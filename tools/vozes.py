"""Gera a voz gravada do Lumi com o Gemini TTS (o mesmo motor de voz do Google AI Studio).

Lê todas as falas do código do jogo (web/src/jogo), divide em frases e grava um .wav por frase em
web/public/voz, com o índice falas.json. O jogo (som.ts) toca os arquivos quando todas as frases de uma
fala têm áudio; senão, usa a voz do sistema. Rodar de novo só grava as frases novas.

    GEMINI_API_KEY=... python3 -I tools/vozes.py          # grava o que falta
    python3 -I tools/vozes.py --listar                    # só mostra as frases
    python3 -I tools/vozes.py --teste                     # confere a extração

Trocar a voz: LUMI_VOZ=Achird (e apagar web/public/voz para regravar tudo).
"""
import base64
import hashlib
import json
import os
import pathlib
import re
import sys
import time
import urllib.error
import urllib.request
import wave
from array import array

RAIZ = pathlib.Path(__file__).resolve().parent.parent
FONTES = RAIZ / 'web/src/jogo'
SAIDA = RAIZ / 'web/public/voz'
MODELO = os.environ.get('LUMI_MODELO', 'gemini-2.5-flash-preview-tts')
# Leda é a voz "jovem" do Gemini: combina com um personagem criança. Alternativas calmas: Sulafat (calorosa), Achird (amigável).
VOZ = os.environ.get('LUMI_VOZ', 'Leda')
ESTILO = ('Leia em português do Brasil, devagar, com voz calma, acolhedora e natural, '
          'como um personagem amigo falando com uma criança de 4 anos:')
IGNORAR = {'Adulto.tsx'}  # texto para o adulto ler, não fala
TECLAS = {'Enter', 'Escape', 'ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp'}
TAXA = 24000  # o Gemini TTS devolve PCM 16 bits mono a 24 kHz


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
                for f in frases(lit):
                    if (re.match(r'[A-ZÀ-Ý] ?[a-zà-ÿ]', f) and f not in TECLAS
                            and not re.search(r'[${}\'"`<>/=#()\[\]]', f)):
                        achadas.setdefault(chave(f), f)
    return achadas


def gravar_pcm(texto, api):
    corpo = {
        'contents': [{'parts': [{'text': f'{ESTILO} {texto}'}]}],
        'generationConfig': {'responseModalities': ['AUDIO'],
                             'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': VOZ}}}},
    }
    req = urllib.request.Request(
        f'https://generativelanguage.googleapis.com/v1beta/models/{MODELO}:generateContent',
        data=json.dumps(corpo).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': api})
    for tentativa in range(6):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                dados = json.load(r)
            return base64.b64decode(dados['candidates'][0]['content']['parts'][0]['inlineData']['data'])
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 503):  # limite por minuto do plano gratuito: espera e tenta de novo
                time.sleep(20 * (tentativa + 1))
                continue
            sys.exit(f'Gemini respondeu {e.code}: {e.read().decode()[:400]}')
    sys.exit('Desisti depois de 6 tentativas (limite diário da API?). Rode de novo mais tarde: continua de onde parou.')


def aparar(pcm):
    """Tira o silêncio do começo e do fim (o tempo da cena vem da duração do áudio)."""
    a = array('h', pcm)
    alto = [i for i, v in enumerate(a) if abs(v) > 600]
    if not alto:
        return a
    folga = TAXA // 12
    return a[max(0, alto[0] - folga): alto[-1] + folga]


def main():
    falas = extrair()
    if '--listar' in sys.argv:
        print('\n'.join(falas.values()))
        return print(f'\n{len(falas)} frases', file=sys.stderr)
    if '--teste' in sys.argv:
        return teste(falas)
    api = os.environ.get('GEMINI_API_KEY') or sys.exit('Defina GEMINI_API_KEY (crie em https://aistudio.google.com/apikey).')
    SAIDA.mkdir(parents=True, exist_ok=True)
    indice_arq = SAIDA / 'falas.json'
    antigo = json.loads(indice_arq.read_text()) if indice_arq.exists() else {}
    indice = {}
    for n, (k, f) in enumerate(falas.items(), 1):
        nome = hashlib.sha1(k.encode()).hexdigest()[:12] + '.wav'
        if k in antigo and (SAIDA / nome).exists():
            indice[k] = antigo[k]
            continue
        print(f'[{n}/{len(falas)}] {f}')
        amostras = aparar(gravar_pcm(f, api))
        with wave.open(str(SAIDA / nome), 'wb') as w:
            w.setnchannels(1), w.setsampwidth(2), w.setframerate(TAXA)
            w.writeframes(amostras.tobytes())
        indice[k] = {'f': nome, 'ms': round(len(amostras) * 1000 / TAXA)}
        indice_arq.write_text(json.dumps(indice, ensure_ascii=False, indent=0))  # salva a cada frase: dá pra parar e continuar
    indice_arq.write_text(json.dumps(indice, ensure_ascii=False, indent=0))
    print(f'{len(indice)} frases com voz em {SAIDA}')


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
        'Tchau!', 'Cinco', 'Mais um tempo',
    ]
    faltam = [f for t in montadas for f in frases(t) if chave(f) not in falas]
    assert not faltam, f'sem áudio: {faltam}'
    assert chave('Triste?') == chave('triste') == 'triste'
    assert 'enter' not in falas and not any('${' in f for f in falas.values())
    print(f'ok: {len(falas)} frases')


if __name__ == '__main__':
    main()
