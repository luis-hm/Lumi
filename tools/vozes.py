"""Gera a voz gravada do Lumi com o edge-tts (vozes neurais da Microsoft, grátis e sem chave).

Lê todas as falas do código do jogo (web/src/jogo), divide em frases e grava um .mp3 por frase em
web/public/voz, com o índice falas.json. O jogo (som.ts) toca os arquivos quando todas as frases de uma
fala têm áudio; senão, usa a voz do sistema. Rodar de novo só grava as frases novas.

    pip install edge-tts
    python -I tools/vozes.py              # grava o que falta
    python -I tools/vozes.py --listar     # só mostra as frases
    python -I tools/vozes.py --teste      # confere a extração

Trocar a voz ou o jeito: mude VOZ/VELOCIDADE/TOM e apague web/public/voz para regravar tudo.
"""
import asyncio
import hashlib
import json
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
FONTES = RAIZ / 'web/src/jogo'
SAIDA = RAIZ / 'web/public/voz'
# Francisca "personagem", mais aguda (escolhida pela equipe entre Francisca, Thalita e Antonio). Era -15%: a equipe pediu mais rápido.
VOZ, VELOCIDADE, TOM = 'pt-BR-FranciscaNeural', '+0%', '+25Hz'
IGNORAR = {'Adulto.tsx'}  # texto para o adulto ler, não fala
TECLAS = {'Enter', 'Escape', 'ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp'}


# Mesma regra de frases() e chave() em web/src/jogo/som.ts.
def frases(texto):
    return re.split(r'(?<=[.!?…])\s+', texto.strip())


def chave(frase):
    return re.sub(r'[\s.!?…,:;]+$', '', re.sub(r'\s+', ' ', frase.lower())).strip()


def extrair():
    """Frases faladas: literais do código que começam com maiúscula. Pedaços montados com ${} ficam de fora
    (o jogo usa frases inteiras para isso; o que sobrar cai na voz do sistema)."""
    achadas = {}
    for arq in sorted(FONTES.rglob('*.ts*')):
        if arq.name in IGNORAR:
            continue
        cod = re.sub(r'/\*.*?\*/', '', arq.read_text(), flags=re.S)
        cod = re.sub(r'(^|\s)//.*', '', cod)
        for aspas in ("'", '"', '`'):
            for lit in re.findall(f'{aspas}((?:[^{aspas}\\\\\\n]|\\\\.)*){aspas}', cod):
                # o texto começa com maiúscula (ou com um ${} de template); as frases do meio podem não começar
                # ("Ah... agora é a vez do amigo.")
                if not re.match(r'[A-ZÀ-Ý] ?[a-zà-ÿ]|\$\{', lit.strip()) or lit in TECLAS:
                    continue
                for f in frases(lit):
                    if re.search(r'[a-zà-ÿ]', f) and not re.search(r'[${}\'"`<>/=#()\[\]]', f):
                        achadas.setdefault(chave(f), f)
    return achadas


async def gravar(falas):
    try:
        import edge_tts
    except ImportError:
        sys.exit('Instale o edge-tts: pip install edge-tts')
    SAIDA.mkdir(parents=True, exist_ok=True)
    indice_arq = SAIDA / 'falas.json'
    antigo = json.loads(indice_arq.read_text()) if indice_arq.exists() else {}
    indice, vez = {}, asyncio.Semaphore(6)

    async def uma(k, f):
        nome = hashlib.sha1(k.encode()).hexdigest()[:12] + '.mp3'
        arq = SAIDA / nome
        if not (k in antigo and arq.exists()):
            async with vez:
                for tentativa in range(4):
                    try:
                        # o mp3 termina com quase 1 s de silêncio: a duração que vale é o fim da última palavra
                        audio, fim = bytearray(), 0
                        async for ch in edge_tts.Communicate(f, VOZ, rate=VELOCIDADE, pitch=TOM, boundary='WordBoundary').stream():
                            if ch['type'] == 'audio':
                                audio += ch['data']
                            elif ch['type'] == 'WordBoundary':
                                fim = max(fim, ch['offset'] + ch['duration'])  # em unidades de 100 ns
                        arq.write_bytes(audio)
                        antigo[k] = {'f': nome, 'ms': round(fim / 10000)}
                        break
                    except Exception as e:  # rede instável: tenta de novo
                        if tentativa == 3:
                            raise SystemExit(f'falhou em "{f}": {e}')
                        await asyncio.sleep(2 * (tentativa + 1))
            print(f'gravou: {f}')
        indice[k] = antigo[k]

    await asyncio.gather(*(uma(k, f) for k, f in falas.items()))
    indice_arq.write_text(json.dumps(dict(sorted(indice.items())), ensure_ascii=False, indent=0))
    print(f'{len(indice)} frases com voz em {SAIDA}')


def main():
    falas = extrair()
    if '--listar' in sys.argv:
        print('\n'.join(falas.values()))
        return print(f'\n{len(falas)} frases', file=sys.stderr)
    if '--teste' in sys.argv:
        return teste(falas)
    asyncio.run(gravar(falas))


def teste(falas):
    # Falas que o jogo monta na hora: toda frase delas precisa ter áudio, senão a fala inteira cai na voz do sistema.
    montadas = [
        'Feliz. Pode ser. Cada um sente de um jeito. Eu tô me sentindo triste, porque eu queria continuar brincando.',
        'Bravo. Pode ser. Cada um sente de um jeito. Eu tô me sentindo bravo, porque eu quero muito a minha vez. Esperar é difícil. '
        'Sentir raiva pode acontecer. A gente não pode machucar. A gente pode respirar, pedir ajuda ou se afastar um pouco.',
        'Respirar 3 vezes. Boa escolha. Eu faço com você.',
        'Pedir uma pausa. Boa escolha. Eu faço com vocês.',
        'Massinha! Boa escolha. O parque fica pra outro dia.',
        'No lugar do parque, desenhar na sala! Toca no cartão pra gente ir.',
        'Pronto! Ainda tô um pouquinho bravo, mas eu consegui esperar.',
        'Aqui no cantinho tá quietinho. Ainda tô um pouquinho preocupado, mas já tô melhor.',
        'Eba! Agora eu sou verde!',
        'A gente tentou um jeito de se cuidar. Quer mais um tempo, ajuda, ou vamos continuar?',
        'Ah... agora é a vez do amigo.',
        'Tchau!', 'Cinco', 'Mais um tempo',
    ]
    faltam = [f for t in montadas for f in frases(t) if chave(f) not in falas]
    assert not faltam, f'sem áudio: {faltam}'
    assert chave('Triste?') == chave('triste') == 'triste'
    assert 'enter' not in falas and not any('${' in f for f in falas.values())
    print(f'ok: {len(falas)} frases')


if __name__ == '__main__':
    main()
