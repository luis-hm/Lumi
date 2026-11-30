# Lumi: o que mudou da versão 1 para a versão 2

> Para a equipe do Lumi, a professora da disciplina e a estudante de Psicologia que avaliou o protótipo.
> Mostra o que mudou entre a **versão 1** (commit `ec3776a`, o protótipo do vídeo) e a **versão 2** (no ar em
> <https://lumi.codehub.systems>). Quase tudo veio do parecer técnico-pedagógico da estudante, que trabalha com
> crianças de até 9 anos e avaliou o protótipo a partir do vídeo. O parecer é uma contribuição inicial, não uma
> avaliação profissional.

## Resumo

| | Versão 1 | Versão 2 |
|---|---|---|
| **Mensagem** | Terminar a cena **calmo** era o resultado esperado ("Conseguimos!") | Todas as emoções são permitidas, e o Lumi **tenta um jeito de se cuidar, junto** |
| **Emoção** | Havia uma carinha "certa", que brilhava | Toda carinha é aceita: "Pode ser. Cada um sente de um jeito." |
| **Adulto** | O jogo seguia sozinho | Co-regulação: "mais um tempo, ajuda ou continuar?", botão **Ajuda** e tela **Para o adulto** |
| **Comandos** | Casa e "ouvir de novo", só ícone | **Sair · Som · De novo · Pausa · Ajuda**, sempre no mesmo lugar, com ícone e palavra |
| **Voz** | Voz robótica do sistema | Voz gravada (Francisca, tom de personagem), um áudio por frase |
| **Arte** | Lumi triste em todas as emoções | Animações novas da equipe: Lumi **bravo** e **preocupado** |
| **Onde roda** | Só no notebook, com `npm start` | Também no ar, por link, com deploy automático a cada push |

## O ponto central do parecer

> "O principal cuidado que eu teria é não apresentar a autorregulação como algo que a criança precisa conseguir
> sozinha, rapidamente, ou como uma obrigação de parar de sentir determinada emoção."

A versão 1 terminava toda cena com o Lumi **calmo** e o título **"Conseguimos!"**. Sem querer, isso ensinava que
o certo é ficar bem no final. A versão 2 muda a mensagem em três lugares: na escolha da emoção, no fim da
estratégia e na tela final.

## 1. Mensagem pedagógica

| O que o parecer pediu | Versão 1 | Versão 2 |
|---|---|---|
| **Evitar promessas de resultado** ("agora está tudo bem", "conseguimos!") | Final "Conseguimos!" com a carinha de antes (triste) → a de agora (**calmo**) e o adesivo | Final "**A gente fez junto!**" só com o **adesivo**: nenhuma carinha diz como a criança deveria estar se sentindo |
| **A recompensa não pode indicar uma única resposta certa** | A carinha "certa" dava "Você percebeu!" e brilhava; a "errada" dava "obrigado por me ajudar" | Qualquer carinha: "**Triste? Pode ser. Cada um sente de um jeito.**" Depois o Lumi diz o que **ele** sente |
| **A meta não é eliminar a emoção** | "O que pode me ajudar a ficar mais calmo?" | "**O que a gente pode tentar?**" |
| **Todas as emoções são permitidas; algumas ações precisam de limite** | Não havia | Quando aparece raiva: "Sentir raiva pode acontecer. A gente não pode machucar. A gente pode respirar, pedir ajuda ou se afastar um pouco." |
| **Co-regulação** ("Quer mais um tempo ou quer ajuda?") | A estratégia terminava e a cena seguia | No fim de cada estratégia: **Mais um tempo** (o Lumi espera junto) · **Pedir ajuda** · **Continuar** |
| **Co-regulação** ("Vamos fazer juntos?") | "Boa ideia!" | "Boa escolha. **Eu faço com você.**" |
| **Não substituir a mediação adulta** | Não havia nada para o adulto | Tela **Para o adulto** e botão **Ajuda** ("Vamos chamar um adulto?") |

<p align="center">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/v1/conseguimos.png" alt="Versão 1: Conseguimos! com triste → calmo" width="400">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/final.jpg" alt="Versão 2: A gente fez junto! só com o adesivo" width="400">
  <br><sub>Tela final: versão 1 (triste → calmo) e versão 2 (só o adesivo)</sub>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/tempo.jpg" alt="Mais um tempo, pedir ajuda ou continuar" width="400">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/ajuda.jpg" alt="Tela de Ajuda: vamos chamar um adulto?" width="400">
  <br><sub>Novo: "mais um tempo, ajuda ou continuar?" e a tela de Ajuda</sub>
</p>

## 2. Interface (sugestões 1, 2, 3, 5 e 7, as essenciais do parecer)

| O que o parecer pediu | Versão 1 | Versão 2 |
|---|---|---|
| **Comandos principais sempre no mesmo lugar** | Casa à esquerda, "ouvir de novo" à direita, só ícone | Em toda cena: **Sair** e **Som** à esquerda; **De novo**, **Pausa** e **Ajuda** à direita, cada um com ícone e palavra |
| **Botões maiores, mais espaço** (tablet) | Blocos de 62 px, botões redondos de 72 px | Blocos de 78 px, botões de 84 px |
| **Ícone sempre com palavra; tamanho das letras** | Cores do Lumi sem nome; rótulos de 13 px | Nome embaixo de cada cor; rótulos com pelo menos 17 px |
| **Diferenciar o que é clicável do decorativo** | Blocos e balões só "chamavam" na hora de guardar | Tudo o que dá para tocar balança de leve desde o começo; a decoração fica parada |
| **Menos elementos ao mesmo tempo** | O final tinha título, 2 carinhas, seta, adesivo, Lumi e balão | O final tem só título, adesivo, Lumi e balão. Na pergunta "mais um tempo", some o que era da estratégia |
| **Silenciar o jogo; música e efeitos separados** | Só a professora desligava a voz (tecla V, no teatro) | Botão **Som / Sem som** em todas as telas (desliga tudo); na tela do adulto, **voz**, **efeitos** e **música** separados |
| **Evitar sons repentinos** | Sino e festa com entrada seca | Sino e festa entram devagar e mais baixos |
| **Comunicação funcional** ("ajuda", "pausa", "de novo", "quero sair") | Não havia | Botões **Ajuda**, **Pausa**, **De novo** e **Sair** |

<p align="center">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/v1/escolher.png" alt="Versão 1: escolher situação" width="400">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/escolher.jpg" alt="Versão 2: escolher situação com Início e Som" width="400">
  <br><sub>Escolha da situação: versão 1 e versão 2 (comandos Início e Som com nome)</sub>
</p>

## 3. Voz (sugestão 4)

| O que o parecer pediu | Versão 1 | Versão 2 |
|---|---|---|
| **Voz acolhedora e natural** | Voz do sistema (`speechSynthesis`), robótica e diferente em cada computador | Voz gravada: **Francisca** (vozes neurais da Microsoft, via edge-tts), com tom de personagem. A equipe escolheu ouvindo amostras de 3 vozes |
| **Frases curtas e pausas depois das perguntas** | As opções eram lidas logo depois da pergunta | 1,5 s de silêncio depois de cada pergunta, antes de ler as opções; pausa curta entre as frases |
| **Nenhuma fala cortada** | A duração era estimada pelo tamanho do texto | Cada fala dura o tempo real do áudio (até o fim da última palavra). Os áudios são baixados todos no início, para nenhum chegar atrasado. Testado nos 4 cenários sem nenhum corte |

A voz foi primeiro mais lenta (-15%). A equipe pediu mais rápida, e ela ficou na velocidade normal da Francisca.

## 4. Arte

| Versão 1 | Versão 2 |
|---|---|
| Em todo cenário, o Lumi aparecia **triste** na hora da emoção, mesmo quando o que ele sentia era raiva ou preocupação | Animações novas da equipe: **Lumi bravo** (braços cruzados) em *Esperar a vez* e **Lumi preocupado** (gota de suor) em *Barulho demais*, nas 4 cores |

<p align="center">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/sinal-bravo.jpg" alt="Lumi bravo esperando o balanço" width="400">
  <img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/emocao-preocupado.jpg" alt="Lumi preocupado no barulho" width="400">
  <br><sub>Lumi bravo (Esperar a vez) e Lumi preocupado (Barulho demais)</sub>
</p>

## 5. Para o adulto (sugestão 6)

Tela nova, aberta **segurando o logo por 2 segundos**, para a criança não entrar sem querer. Ela traz:

- o jogo como **recurso para brincar e conversar junto**, não como tratamento;
- como conversar durante o jogo: jogar ao lado, esperar a resposta, comentar em vez de perguntar em sequência, não
  existe carinha certa, o limite é para a ação;
- uma **pergunta de conversa** e o **objeto para a sala** de cada cenário (caixa do depois, agenda com cartão de
  mudança, ampulheta, abafador e cartão de pausa);
- cuidados (nunca usar durante a crise) e as chaves de **voz**, **efeitos** e **música**.

<p align="center"><img src="https://raw.githubusercontent.com/luis-hm/Lumi/main/docs/img/adulto.jpg" alt="Tela Para o adulto" width="560"></p>

## 6. Outras mudanças

- **Deploy:** o jogo está em <https://lumi.codehub.systems>. Todo push na `main` publica sozinho (Coolify, via webhook
  do GitHub). Na versão 1, ele só rodava no notebook.
- **Correção:** a faixa do sinal ("Hora de guardar os brinquedos!") escapava pela direita enquanto piscava.
- **Música de fundo:** *Happy Lullaby*, de cynicmusic (CC0, [OpenGameArt](https://opengameart.org/content/happy-lullaby-song17)), uma
  canção de ninar com sinos. Toca bem baixa, fica mais baixa quando o Lumi fala e some na Pausa. Na versão 1 não havia música.
- **Pausa** cobre a cena e cala o jogo; ao voltar, o Lumi repete a última fala.

## Referências de como as escolas fazem

- **Pyramid Model (CSEFEL, Vanderbilt).** Trata o letramento emocional como algo a ensinar de propósito. Na
  *Técnica da Tartaruga*, a criança (1) percebe o que sente, (2) para o corpo, (3) entra no casco e respira 3
  vezes, (4) **sai quando estiver pronta** e pensa numa solução. É ensinada em grupo, com fantoche, e com o adulto
  fazendo junto, o mesmo papel do Lumi no modo teatro. O passo 4 é o nosso "mais um tempo".
  <https://csefel.vanderbilt.edu/modules-archive/module2/script.html>
- **Zones of Regulation.** O cantinho da calma serve para a criança entender do que precisa, com o adulto junto,
  e nenhum estado emocional vale mais que outro (por isso o final não mostra mais "calmo").
  <https://zonesofregulation.com/how-to-add-a-regulation-station-to-your-classroom/>
- **BNCC, campo de experiência "O eu, o outro e o nós".** A criança aprende a perceber e regular emoções na
  convivência com adultos e outras crianças: o jogo é recurso mediado, não autônomo.
  <https://novaescola.org.br/base/conteudo/58/o-que-sao-os-campos-de-experiencia-da-educacao-infantil>
- Citadas no parecer: QUEIROZ, MACIEL e BRANCO (2006), *Paidéia* 16(34); LINHARES e MARTINS (2015),
  *Estudos de Psicologia* 32(2), 281–293; BARBOSA, MARINHEIRO e BROCCHI (2025), *Revista CEFAC* 27(5).

## Ficou para depois

- **"Mais um tempo" não repete a estratégia:** o Lumi espera junto e pergunta de novo. Para repetir (respirar mais
  uma vez), cada cenário precisaria reiniciar a própria estratégia.
- **"Não gostei"**, da lista de comunicação funcional, não virou botão. Hoje o caminho é Sair ou Ajuda.
- **iPad/iPhone:** não testado. O Safari às vezes bloqueia áudio que começa sem um toque na hora.
