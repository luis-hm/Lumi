<h1 align="center">🤖 Lumi e as Emoções</h1>

<p align="center">
  <b>Jogo educativo para ensaiar as transições da rotina escolar com crianças de 3 a 6 anos, incluindo crianças com TEA e TDAH.</b>
</p>

<p align="center">
  <a href="https://lumi.codehub.systems"><img alt="No ar" src="https://img.shields.io/badge/no%20ar-lumi.codehub.systems-2C3755"></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white">
  <img alt="Voz gravada" src="https://img.shields.io/badge/voz-edge--tts%20pt--BR-7C4DFF">
  <img alt="Sem backend" src="https://img.shields.io/badge/backend-nenhum-6CC17A">
  <img alt="IHC UFC Russas" src="https://img.shields.io/badge/IHC-UFC%20Russas-F0776B">
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/escolher.jpg" alt="Tela de escolha de situação com os 4 cenários" width="720">
</p>

**Jogue agora:** <https://lumi.codehub.systems> · **Modo teatro (turma):** <https://lumi.codehub.systems/?teatro>

---

## 📌 Apresentação

O **Lumi** é um jogo para a Educação Infantil. A criança vive, junto com um robozinho astronauta, um momento
difícil da rotina, como parar de brincar, ver o plano mudar, esperar a vez ou aguentar barulho demais. Assim ela
ensaia, com segurança, o que fazer quando esse momento chegar na vida real.

**O problema.** Nas entrevistas com professoras, apareceu que a crise da criança quase nunca vem da atividade em
si. Ela vem do **momento em que a atividade acaba e a criança é pega de surpresa**. O Lumi ensaia exatamente esse
momento, sempre na mesma sequência:

```
vai acabar  →  o que eu sinto no corpo  →  que nome tem  →  o que eu posso tentar  →  a gente faz junto
```

**Para quem.** Crianças de 3 a 6 anos, numa sala onde convivem crianças autistas (TEA), com TDAH e com
desenvolvimento típico. O jogo é **mediado por um adulto**: é um recurso para brincar e conversar junto, não um
tratamento nem um substituto da professora ou da família.

**Frase-guia do projeto:** *uma atividade pode terminar sem que isso seja algo ruim.*

**Dois jeitos de usar:**

- **Com uma criança**, no notebook ou no tablet: ela toca nas coisas e o Lumi responde.
- **Com a turma (modo teatro):** a professora projeta a cena e conduz a história pelo teclado ou por um passador de
  slides. Nada avança sozinho.

**Versão 2.** A versão atual incorpora o parecer de uma estudante de Psicologia que trabalha com crianças pequenas.
O que mudou e por quê está em [docs/MUDANCAS.md](docs/MUDANCAS.md).

## 🛠️ Ferramentas

| Camada | Ferramenta | Para quê |
| --- | --- | --- |
| App | **Next.js 16** (App Router) + **React 19** | Página web. O jogo é um Client Component carregado sem SSR, porque usa áudio e `localStorage` |
| Linguagem | **TypeScript** | Todo o código do jogo |
| Palco | CSS puro | Palco fixo de 1280×720 escalado para qualquer tela; animações em CSS |
| Voz | **edge-tts** (voz neural Francisca, pt-BR) | 234 frases gravadas em mp3 por `tools/vozes.py`; sem gravação, cai na voz do sistema (`speechSynthesis`) |
| Efeitos | **WebAudio** | Sino, toque, chuva, palmas e notas gerados em código, sem arquivos, com volume baixo |
| Música | *Happy Lullaby*, de cynicmusic ([CC0](https://opengameart.org/content/happy-lullaby-song17)) | Canção de ninar com sinos, em loop e bem baixa, tocada pelo WebAudio |
| Progresso | `localStorage` | Cor do Lumi, adesivos ganhos e preferências de som |
| Arte | Arte da equipe + **Python** (Pillow, NumPy, SciPy, PyAV) | `tools/assets.py` recorta o fundo verde dos vídeos, gera as animações e recolore o Lumi nas 4 cores |
| Props | SVG desenhado no **Doop** | Agenda, ampulheta, balanço, abafador, cabana, cartões de estratégia |
| Deploy | **Docker** + **Coolify** | Push na `main` publica sozinho em lumi.codehub.systems (webhook do GitHub) |

## 🖥️ Telas

### Início

Logo, o Lumi acenando e dois botões grandes: **Iniciar** e **Cor do Lumi**. No canto superior direito fica o botão
**Som**, que liga e desliga todo o som do jogo. No canto inferior, uma dica discreta para o adulto: segurar o logo
por 2 segundos abre a tela **Para o adulto**.

<p align="center"><img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/inicio.jpg" alt="Tela inicial" width="640"></p>

### Cor do Lumi

A criança escolhe o Lumi azul, vermelho, verde ou amarelo. Cada opção tem o **nome da cor escrito** e falado ("Eba!
Agora eu sou verde!"). A escolha fica salva e vale para todas as poses e animações.

<p align="center"><img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/cor.jpg" alt="Escolha da cor do Lumi" width="640"></p>

### Escolher a situação

Os 4 cenários aparecem como cartões ilustrados com o nome. O Lumi aponta e convida: "Escolhe um momento do meu dia
pra gente viver junto!". Quem já jogou um cenário vê uma **estrela** no cartão (o adesivo ganho).

<p align="center"><img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/escolher.jpg" alt="Escolher a situação" width="640"></p>

### Cena: abertura, aviso e sinal

A cena começa com uma atividade gostosa (montar a torre, olhar a agenda, ver o balanço, a festa). No topo, a
**rotina visual Agora → Depois** mostra o que está acontecendo e o que vem depois. O anel do **Agora** vai enchendo:
na metade vem o **aviso leve** ("Daqui a pouquinho…"); cheio, vem o **sinal**, uma faixa com sino suave ("Hora de
guardar os brinquedos!"). Logo depois o Lumi diz o que sente **no corpo** ("Minha barriga ficou apertada").

<p align="center">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/abertura.jpg" alt="Abertura com aviso leve" width="400">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/sinal.jpg" alt="Sinal de transição" width="400">
</p>

### Como o Lumi está se sentindo?

O Lumi pergunta, espera um pouco e lê cada carinha em voz alta, destacando a que está lendo. São **3 carinhas por
cenário**, escolhidas para aquela situação. **Toda escolha é aceita**: "Triste? Pode ser. Cada um sente de um
jeito." Depois o Lumi conta o que **ele** sente. Se aparece raiva, ele diz o limite: "Sentir raiva pode acontecer.
A gente não pode machucar."

<p align="center">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/emocao.jpg" alt="Escolha da emoção" width="400">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/emocao-preocupado.jpg" alt="Lumi preocupado no barulho" width="400">
</p>

### O que a gente pode tentar?

Três estratégias em cartões ilustrados, também lidas em voz alta. Cada cenário tem pelo menos uma **de corpo**
(respirar, apertar as mãos) e uma **de pedir** (cartão de pausa, olhar a agenda). Ao escolher, o Lumi comenta:
"Boa escolha. Eu faço com você."

<p align="center"><img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/estrategia.jpg" alt="Escolha da estratégia" width="640"></p>

### Fazer junto

A criança faz a estratégia junto com o Lumi, tocando na tela: o balão enche e esvazia no ritmo da respiração, os
números acendem na contagem, a areia da ampulheta cai, as notas da música acendem, o abafador desce no ouvido do
Lumi, o medidor de barulho baixa. Ao terminar, o Lumi diz como está, **sem fingir que passou**: "Ainda tô um
pouquinho triste, mas agora eu consigo."

<p align="center">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/fazer-respirar.jpg" alt="Respirar no balão" width="400">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/fazer-ampulheta.jpg" alt="Virar a ampulheta" width="400">
</p>

### Mais um tempo, ajuda ou continuar?

Ninguém precisa ficar bem na hora. O Lumi pergunta: "A gente tentou um jeito de se cuidar. Quer mais um tempo,
ajuda, ou vamos continuar?"

- **Mais um tempo:** ele espera junto.
- **Pedir ajuda:** abre o cartão de ajuda.
- **Continuar:** segue para a transição.

<p align="center"><img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/tempo.jpg" alt="Mais um tempo, pedir ajuda ou continuar" width="640"></p>

### A transição e o final

A criança faz a transição de verdade: guarda os blocos na **caixa do depois** ("eles vão me esperar"), escolhe a
brincadeira nova, vai para o balanço, volta para a festa. No final, **"A gente fez junto!"** e um **adesivo** do
cenário. Depois o Lumi devolve a pergunta para a criança ("E você? O que você faz quando precisa parar de
brincar?"), espera a conversa com o adulto, se despede, e o jogo volta sozinho ao início: **o jogo também acaba**.

<p align="center">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/transicao.jpg" alt="Guardar os blocos na caixa do depois" width="400">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/final.jpg" alt="A gente fez junto! com o adesivo" width="400">
</p>

### Pausa e Ajuda

Disponíveis a qualquer momento da cena. **Pausa** cobre a cena inteira, cala o jogo e para o anel do tempo ("Tudo
bem. Eu espero você."). **Ajuda** mostra um cartão para chamar um adulto. Ao **Voltar**, o Lumi repete a última fala.

<p align="center">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/pausa.jpg" alt="Tela de pausa" width="400">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/ajuda.jpg" alt="Tela de ajuda" width="400">
</p>

### Para o adulto

Aberta segurando o logo por 2 segundos. Explica como usar o jogo **junto** com a criança:

- esperar a resposta;
- comentar em vez de perguntar em sequência;
- lembrar que não existe carinha certa.

Também traz, para cada cenário, a **pergunta de conversa** e o **objeto para a sala**, os cuidados (nunca usar
durante a crise) e as chaves separadas de **voz**, **efeitos** e **música**.

<p align="center"><img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/adulto.jpg" alt="Tela Para o adulto" width="640"></p>

### Modo teatro

Pelo link `/?teatro`. O Lumi fala com "vocês", os botões somem da tela projetada e a cena espera a professora a cada
passo. Uma setinha amarela no canto avisa que a cena está esperando.

<p align="center"><img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/teatro.jpg" alt="Modo teatro" width="640"></p>

| Tecla | O que faz |
| --- | --- |
| `Espaço` `→` `PageDown` `Enter` | avança: enche o anel, segue a história, toca no que está piscando, ou escolhe "continuar" |
| `←` `PageUp` `R` | repete a última fala |
| `1` `2` `3` | registra a carinha, a estratégia ou a opção (mais tempo, ajuda, continuar) que a turma escolheu |
| `V` | liga/desliga a voz (sem voz, a professora faz o Lumi e lê o balão) |
| `Esc` | volta ao início |

## ✨ Funcionalidades

- **4 cenários** de transição difícil, cada um com cenário, objetos tocáveis, 3 emoções e 3 estratégias próprias.
- **Rotina visual Agora → Depois** com anel de tempo, aviso leve e sinal de transição.
- **Leitura em voz alta** de toda pergunta e opção, com destaque da opção que está sendo lida.
- **Voz gravada** do Lumi, em 234 frases, com pausa depois de cada pergunta.
- **Estratégias interativas:** respirar, contar, dar tchau, olhar a agenda, escolher outra brincadeira, virar a
  ampulheta, apertar as mãos, cantar, pôr o abafador, mostrar o cartão de pausa, ir para o cantinho.
- **Co-regulação:** "mais um tempo / ajuda / continuar" no fim de cada estratégia.
- **Música de fundo** suave, que fica mais baixa quando o Lumi fala e some na Pausa.
- **Comandos fixos** em toda cena: Sair, Som, De novo, Pausa, Ajuda.
- **Personalização:** 4 cores do Lumi, com todas as animações recoloridas.
- **Adesivos** por cenário concluído, guardados no navegador.
- **Tela para o adulto** com orientação e ajuste de som.
- **Modo teatro** para a turma, controlado por teclado ou passador de slides.
- **Sem cadastro e sem backend:** nada sai do navegador.

## 🧭 Fluxo de navegação

```mermaid
flowchart TD
    I[Início] -->|Iniciar| S[Escolher situação]
    I -->|Cor do Lumi| C[Cor do Lumi] -->|Pronto| I
    I -->|segurar o logo 2 s| A[Para o adulto] -->|Voltar| I
    S -->|toca num cenário| AB

    subgraph Cena
      AB[Abertura<br/>brincar · anel enche] --> AV[Aviso leve<br/>'daqui a pouquinho']
      AV --> SI[Sinal + o que o Lumi<br/>sente no corpo]
      SI --> EM[Como o Lumi está<br/>se sentindo?]
      EM --> ES[O que a gente<br/>pode tentar?]
      ES --> FJ[Fazer junto]
      FJ --> MT{Mais um tempo,<br/>ajuda ou continuar?}
      MT -->|mais um tempo| ESP[Lumi espera junto] --> MT
      MT -->|ajuda| AJ[Cartão de ajuda] --> MT
      MT -->|continuar| TR[Transição<br/>guardar · ir · voltar]
      TR --> FI[A gente fez junto!<br/>adesivo]
      FI --> EV[E você?<br/>conversa com o adulto]
    end

    EV -->|o Lumi se despede| I
    Cena -.->|Pausa / Ajuda a qualquer momento| P[Tela de pausa ou ajuda] -.->|Voltar| Cena
    Cena -.->|Sair| I
```

## 📏 Regras de interação

1. **Nenhum caminho de erro** (RF10, R-IHC09). Toda carinha e toda estratégia são aceitas, e nenhuma emoção é a
   "certa".
2. **O final não promete resultado.** O Lumi termina "um pouquinho" triste (ou bravo, ou preocupado), e a tela final
   mostra só o adesivo, nunca uma carinha de "agora estou calmo".
3. **Aviso antes, sinal depois.** O fim nunca chega de surpresa: anel do Agora, aviso leve e só então o sinal.
4. **Primeiro o corpo, depois o nome.** O Lumi diz o que sente no corpo antes de a criança escolher a emoção.
5. **Todas as emoções podem; o limite é para a ação.** "Sentir raiva pode acontecer. A gente não pode machucar."
6. **Co-regulação.** O Lumi faz junto ("Eu faço com você") e oferece mais tempo ou ajuda antes de seguir.
7. **Retorno imediato em dois canais** (R-IHC05, R-IHC10). Todo toque responde na hora com som e movimento; toda
   fala aparece também em balão.
8. **Poucos elementos por tela.** São 3 carinhas e 3 estratégias, e o que não é da etapa atual some.
9. **Linguagem literal**, sem metáforas ("cabeça quente", "explodir"), porque criança autista entende ao pé da letra.
10. **Dica sem cobrança.** Depois de 8 s sem toque, as opções balançam de leve. Nenhuma mensagem de "você
    precisa…".
11. **O jogo também acaba.** No fim, o Lumi se despede e o jogo volta sozinho ao início.

## ♿ Acessibilidade

| Recurso | Como funciona |
| --- | --- |
| **Leitura em voz alta** | A criança não precisa ler. Toda pergunta e toda opção são faladas, e a opção lida fica destacada |
| **Legenda** | Toda fala aparece em balão, para o adulto acompanhar e para quem não ouve bem |
| **Ícone + palavra + voz** | Nada depende só de cor: carinhas, estratégias, cores do Lumi e comandos têm nome escrito e falado |
| **Comandos fixos** | Sair, Som, De novo, Pausa e Ajuda sempre no mesmo lugar, com ícone e palavra |
| **Repetir a fala** | Botão **De novo** (tecla `R` no teatro) |
| **Tempo de resposta** | Pausa de 1,5 s depois de cada pergunta; nada exige pressa; o anel para durante a Pausa |
| **Alvos de toque grandes** | Botões de 84 px e objetos de pelo menos 78 px no palco, com espaço entre eles (pensado para tablet) |
| **Tocável × decorativo** | Tudo que dá para tocar tem contorno e balança de leve; a decoração fica parada |
| **Controle de som** | Botão **Som / Sem som** em todas as telas; voz, efeitos e música separados na tela do adulto; a música abaixa enquanto o Lumi fala; sons com entrada suave e volume baixo, sem susto |
| **Sensibilidade sonora** | No cenário "Barulho demais", o barulho aparece num medidor visual, nunca tocado alto |
| **Comunicação funcional** | Botões **Ajuda** e **Pausa**, e estratégias "de pedir" (cartão de pausa, chamar um adulto) |
| **Movimento reduzido** | Com `prefers-reduced-motion` ativado no sistema, as animações são desligadas |
| **Contraste e leitura** | Texto marinho sobre branco, contorno grosso, fonte arredondada, rótulos com no mínimo 17 px |
| **Teclado** | O modo teatro funciona inteiro pelo teclado ou por um passador de slides |
| **Sem cadastro** | Não pede login, e-mail ou dado pessoal; nada sai do navegador |

## 🎭 Os 4 cenários

Os cenários foram desenhados pensando em uma sala real, com crianças com TEA, com TDAH e com desenvolvimento típico
juntas. Cada um trabalha a dificuldade que mais gera crise para um desses grupos.

| Cenário | Agora → Depois | Para quem pesa mais | O Lumi sente | O que a criança faz junto |
| --- | --- | --- | --- | --- |
| 🧱 **Parar o que eu gosto** | Brincar → Roda | hiperfoco (TEA, TDAH) | triste | respirar no balão · contar até 5 · dar tchau para cada bloco, que vai para a *caixa do depois* |
| 🌧️ **Mudou o plano** | Roda → ~~Parque~~ → Massinha | previsibilidade (TEA) | preocupado | tocar no cartão **Mudou!** da agenda · escolher outra brincadeira · respirar |
| ⏳ **Esperar a vez** | Vez do amigo → Minha vez | controle do impulso (TDAH) | bravo | virar a ampulheta · apertar as mãos e contar · cantar baixinho |
| 🎈 **Barulho demais** | Festa → Parabéns → Cantinho → Festa | sensorial (TEA) | preocupado | pôr o abafador · mostrar o cartão de pausa · ir para o cantinho calmo |

A justificativa de cada escolha, com o material para usar na sala e os cuidados, está em
[docs/CENARIOS.md](docs/CENARIOS.md).

## 🧩 Como o código se organiza

Toda cena segue os mesmos passos. Quem cuida deles é um motor comum, e cada cenário só descreve o próprio palco.

```mermaid
flowchart TD
    App[App.tsx<br/>início · cor · escolher situação] --> Cena
    App --> Adulto[Adulto.tsx<br/>orientação + som]
    Cena[Cena.tsx · motor<br/>passos · emoção · estratégia · mais tempo · final · pausa/ajuda · teatro] --> P1[cenarios/guardar.tsx]
    Cena --> P2[cenarios/mudou.tsx]
    Cena --> P3[cenarios/esperar.tsx]
    Cena --> P4[cenarios/barulho.tsx]
    P1 & P2 & P3 & P4 -.usam.-> M[motor.tsx<br/>anel do Agora · respirar · contar · abafador]
```

Passos de uma cena: `abertura → sinal → emocao → estrategia → fazer → (mais um tempo) → transicao → conseguimos`.

```
web/src/jogo/
├── App.tsx        # telas de início, cor e escolha
├── Adulto.tsx     # tela "Para o adulto"
├── Cena.tsx       # motor da cena, comandos fixos, pausa/ajuda, modo teatro
├── motor.tsx      # peças comuns entre cenários
├── cenarios/      # um arquivo por cenário (para criar o 5º: um arquivo + uma linha em index.ts)
├── ui.tsx         # Lumi, balão, rotina Agora → Depois, botões, ícones
└── som.ts         # voz gravada (com reserva na voz do sistema) e efeitos WebAudio
tools/
├── assets.py      # arte do Drive → web/public (recorte, animações, 4 cores)
└── vozes.py       # falas do código → mp3 em web/public/voz
```

## 🚀 Como rodar

**Pré-requisito:** Node.js 20 ou mais novo.

```bash
git clone https://github.com/luis-hm/Lumi.git
cd Lumi/web
npm install
npm run build && npm start   # http://localhost:3000
```

Na apresentação, use `npm start` e aperte **F11** para a tela cheia. Para desenvolver, use `npm run dev`.

**Voz.** Depois de mudar ou criar falas, grave só as frases novas (grátis, sem chave) e faça commit de
`web/public/voz`:

```bash
pip install edge-tts
python -I tools/vozes.py          # --listar mostra as frases, --teste confere a extração
```

**Deploy.** Push na `main` publica sozinho em <https://lumi.codehub.systems> (Coolify constrói o `web/Dockerfile`).

## 📚 Documentação

- [docs/MUDANCAS.md](docs/MUDANCAS.md): o que mudou da versão 1 para a 2, com o parecer da psicologia e referências.
- [docs/ARQUITETURA.md](docs/ARQUITETURA.md): fluxo, passos, regras de interação e stack.
- [docs/CENARIOS.md](docs/CENARIOS.md): revisão psicopedagógica dos cenários para TEA e TDAH.

---

<p align="center">
  Projeto da disciplina de <b>Interação Humano-Computador</b> · UFC Campus Russas
</p>
