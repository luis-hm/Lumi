# Melhorias a partir do parecer da psicologia

> Para a equipe do Lumi. Registra o que mudou no jogo depois do parecer técnico-pedagógico de uma estudante de
> Psicologia que trabalha com crianças de até 9 anos (avaliação feita a partir do vídeo do protótipo). O
> parecer é uma contribuição inicial, não uma avaliação profissional.

## O ponto central do parecer

O jogo não pode apresentar a autorregulação como algo que a criança precisa conseguir **sozinha, rápido**, nem
como obrigação de **parar de sentir**. O Lumi ensina possibilidades; quem regula junto é o adulto (co-regulação).

## O que mudou

| Parecer | Antes | Agora |
|---|---|---|
| Evitar promessas de resultado | Final "Conseguimos!", com a carinha de antes (triste) e a de agora (**calmo**) | Final "**A gente fez junto!**", com a carinha de antes e a **mesma carinha, menor** ("agora: um pouquinho") |
| A recompensa não pode sugerir uma resposta certa para a emoção | Acertar a emoção dava "Você percebeu!"; errar dava "obrigado por me ajudar", e a carinha certa brilhava | Qualquer carinha recebe "**Pode ser. Cada um sente de um jeito.**" e depois o Lumi diz o que ele sente |
| A meta não é eliminar a emoção | "O que pode me ajudar a ficar mais calmo?" | "**O que a gente pode tentar?**" Quando aparece raiva: "Sentir raiva pode acontecer. A gente não pode machucar. A gente pode respirar, pedir ajuda ou se afastar um pouco." |
| Co-regulação: "Quer mais um tempo ou quer ajuda?" | Terminava a estratégia e a cena seguia | O Lumi pergunta: **Mais um tempo** (ele espera junto) · **Pedir ajuda** · **Continuar** |
| Co-regulação: "Vamos fazer juntos?" | "Boa ideia!" | "Boa escolha. **Eu faço com você.**" (comentário, não mais uma pergunta) |
| Pausa depois das perguntas | As opções eram lidas logo depois da pergunta | 1,5 s de espera antes de ler as opções. Com voz gravada, as frases têm pausa entre si |
| Comunicação funcional (ajuda, pausa, de novo, quero sair) | Só casa e "ouvir de novo", sem nome escrito | Comandos fixos em toda cena: **Sair · De novo · Pausa · Ajuda**, sempre no mesmo lugar, com ícone e palavra |
| Botões maiores (tablet) | Blocos de 62 px e botões redondos de 72 px | Blocos de 78 px e botões de 84 px |
| Ícone sempre com palavra; tamanho das letras | Cores do Lumi sem nome; rótulos de 13 px | Nome embaixo de cada cor; rótulos com no mínimo 17 px |
| Diferenciar o que é clicável | Blocos e balões só "chamavam" na hora de guardar | Tudo que dá para tocar na cena balança de leve desde o começo; a decoração fica parada |
| Menos elementos ao mesmo tempo | — | Na pergunta "mais um tempo", some o que era da estratégia; Pausa e Ajuda cobrem a cena inteira |
| Sem sons repentinos | Sino e festa com ataque seco | Sino e festa entram devagar e mais baixos |
| Música e efeitos ajustáveis | Só a voz desligava (no teatro) | Voz e efeitos se desligam separados, na tela do adulto |
| Voz acolhedora e natural | Voz do sistema | Voz gravada com edge-tts (Francisca, mais lenta e mais aguda, escolhida ouvindo amostras de 3 vozes), um mp3 por frase, gerada por `tools/vozes.py` |
| Orientação para pais e educadores | Não havia | Tela **Para o adulto** (segurar o logo por 2 s): jogar junto, esperar a resposta, não existe carinha certa, perguntas de conversa e objeto da sala por cenário, cuidados, chaves de som |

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

- **"Mais um tempo" não repete a estratégia**: o Lumi espera junto e pergunta de novo. Para repetir (respirar mais
  uma vez), cada cenário precisaria reiniciar a própria estratégia.
- **"Não gostei"**, da lista de comunicação funcional, não virou botão. Hoje o caminho é Sair ou Ajuda.
- **Música de fundo**: o jogo não tem. Se entrar, já tem o controle separado na tela do adulto.
