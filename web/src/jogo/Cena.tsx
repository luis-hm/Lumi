import { useEffect, useRef, useState, type FC } from 'react'
import { alternarVoz, dur, estaMudo, falar, falarDeNovo, pausar, sfx } from './som'
import { Balao, Botao, Comando, Icone, Lumi, type Cor } from './ui'

// Motor da cena (doc §3.1, docs/CENARIOS.md): abertura → sinal → emoção → estratégia → fazer junto → transição → conseguimos.
// O motor cuida do que é igual em todo cenário (emoção, estratégia, final, teatro, voz). O resto é o Palco de cada cenário.
// Nenhum passo tem erro: toda escolha leva ao mesmo final (RF10, R-IHC09). Nenhuma emoção é a "certa" e o final
// não promete que o Lumi ficou bem: ele tentou um jeito de se cuidar, junto (parecer da psicologia, docs/MELHORIAS.md).
export type Passo = 'abertura' | 'sinal' | 'emocao' | 'estrategia' | 'fazer' | 'transicao' | 'conseguimos'
type Opcao = readonly [string, string]
export type Final = { a: string; b: string; c: string }

export type Ctx = {
  passo: Passo; estrategia?: string; teatro: boolean; cor: Cor; fala: string
  dizer: (t: string) => void
  t: (crianca: string, turma: string) => string // fala para uma criança (jogo) ou para a turma (teatro)
  seguir: (acao: () => void, ms: number) => void // avança a história: no jogo depois de ms; no teatro quando a professora apertar
  roteiro: (...r: [number, () => void][]) => () => void
  ir: (p: Passo) => void
  acao: { current?: () => void } // teatro: o que a tecla faz quando a cena não está esperando (tocar no que está "chamando")
  final: { current?: Final } // o Palco pode trocar as falas do final (ex.: a brincadeira escolhida)
  onCasa: () => void
  pausado: boolean // a criança tocou em Pausa ou Ajuda
  maisTempo: () => void // fim da estratégia: "mais um tempo, ajuda ou continuar?"
}

export type Cenario = {
  id: string; nome: string; card: string
  emocoes: readonly Opcao[]; alvo: string; sente: string // a frase em que o Lumi diz o que ele sente, depois da escolha da criança
  estrategias: readonly Opcao[]; pergunta: string
  final: (t: Ctx['t']) => Final
  Palco: FC<{ ctx: Ctx }>
}

// Passos que o motor desenha (Lumi, véu e balão); nos outros quem desenha é o Palco.
export const doMotor = (p: Passo) => p === 'emocao' || p === 'estrategia' || p === 'conseguimos'

const ESPERA = 1500 // depois de perguntar, o Lumi espera antes de ler as opções (tempo de resposta)
// Todas as emoções são permitidas; o limite é para a ação (parecer da psicologia, §2.3).
const LIMITE = 'Sentir raiva pode acontecer. A gente não pode machucar. A gente pode respirar, pedir ajuda ou se afastar um pouco.'
const TEMPO: readonly Opcao[] = [['tempo', 'Mais um tempo'], ['ajuda', 'Pedir ajuda'], ['seguir', 'Continuar']]
const PARADA = { pausa: 'Tudo bem. Eu espero você.', ajuda: 'Vamos chamar um adulto? Mostra este cartão.' }

// teatro: a professora conduz a cena projetada. Nada avança sozinho; espaço/→/PageDown (o passador de slides) avança,
// ←/PageUp ou R repete a fala, 1–3 escolhe, V liga/desliga a voz, Esc sai.
export default function Cena({ cen, cor, teatro, onSair, onConcluir }: {
  cen: Cenario; cor: Cor; teatro: boolean; onSair: () => void; onConcluir: () => void
}) {
  const [passo, setPasso] = useState<Passo>('abertura')
  const [fala, setFala] = useState('')
  const [emocao, setEmocao] = useState<string>()
  const [estrategia, setEstrategia] = useState<string>()
  const [destaque, setDestaque] = useState(-1) // opção que o Lumi está lendo em voz alta
  const [tchau, setTchau] = useState(false)
  const [proximo, setProximo] = useState<() => void>()
  const [mudo, setMudo] = useState(estaMudo)
  const [tempo, setTempo] = useState(false) // painel "mais um tempo / ajuda / continuar"
  const [parada, setParada] = useState<keyof typeof PARADA>() // tela de Pausa ou de Ajuda por cima da cena
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const acao = useRef<() => void>(undefined)
  const final = useRef<Final>(undefined)
  const leitura = useRef<() => void>(undefined)
  useEffect(() => () => (timers.current.forEach(clearTimeout), leitura.current?.(), pausar(false, false)), [])

  const dizer = (t: string) => (setFala(t), falar(t))
  const t = (crianca: string, turma: string) => (teatro ? turma : crianca)
  const seguir = (f: () => void, ms: number) => {
    if (teatro) setProximo(() => f)
    else timers.current.push(setTimeout(f, ms))
  }
  // Executa um roteiro [ms, ação] quando o passo começa; o cleanup cancela (inclusive no StrictMode).
  const roteiro = (...r: [number, () => void][]) => {
    const ts = r.map(([ms, f]) => setTimeout(f, ms))
    return () => ts.forEach(clearTimeout)
  }
  const ctx: Ctx = { passo, estrategia, teatro, cor, fala, dizer, t, seguir, roteiro, ir: setPasso, acao, final, onCasa: onSair, pausado: !!parada, maisTempo }

  // A criança não lê: o Lumi faz a pergunta e depois lê cada opção, destacando a que está falando.
  const apresentar = (pergunta: string, opcoes: readonly Opcao[]) => {
    let ms = 300 + dur(pergunta) + ESPERA
    const leituras = opcoes.map(([, nome], i): [number, () => void] => {
      const em = ms
      ms += dur(nome) + 300
      return [em, () => (setDestaque(i), falar(nome, false))]
    })
    return roteiro([300, () => dizer(pergunta)], ...leituras, [ms, () => setDestaque(-1)])
  }

  // Encerramento: comemora, devolve a pergunta para a criança (espaço pro adulto conversar),
  // se despede e o jogo termina de verdade. O jogo também é uma atividade que acaba.
  const encerrar = () => {
    const { a, b, c } = final.current ?? cen.final(t)
    return roteiro([200, () => {
      sfx.festa()
      onConcluir()
      dizer(a)
      seguir(() => {
        dizer(b)
        // no jogo, pausa fixa pra conversa; no teatro, a roda de conversa dura o que a professora quiser
        seguir(() => (setTchau(true), dizer(c), seguir(onSair, dur(c) + 1200)), dur(b) + 8000)
      }, dur(a) + 400)
    }])
  }

  useEffect(() => {
    if (passo === 'emocao' && !emocao) return apresentar(t('Como você acha que eu estou me sentindo?', 'Como vocês acham que eu estou me sentindo?'), cen.emocoes)
    if (passo === 'estrategia' && !estrategia) return apresentar(cen.pergunta, cen.estrategias)
    if (passo === 'conseguimos') return encerrar()
    // emocao/estrategia nas deps: escolher cancela a leitura das opções que ainda faltavam.
  }, [passo, emocao, estrategia])

  function escolherEmocao(id: string, nome: string) {
    if (emocao) return
    sfx.toque()
    setEmocao(id)
    setDestaque(-1)
    // Acolhe e nomeia, nunca corrige: qualquer carinha "pode ser". Depois o Lumi diz o que ele sente (vocabulário
    // emocional), lembrando que a mesma situação não dá a mesma emoção em todo mundo.
    const raiva = id === 'bravo' || cen.alvo === 'bravo'
    const resposta = `${nome}? Pode ser. Cada um sente de um jeito. ${cen.sente}${raiva ? ' ' + LIMITE : ''}`
    dizer(resposta)
    seguir(() => setPasso('estrategia'), dur(resposta) + 500)
  }

  function escolherEstrategia(id: string, nome: string) {
    if (estrategia) return
    sfx.toque()
    setEstrategia(id)
    setDestaque(-1)
    // comentário que acompanha a ação, não outra pergunta; e o Lumi faz junto (co-regulação)
    const f = `${nome}. Boa escolha. ${t('Eu faço com você.', 'Eu faço com vocês.')}`
    dizer(f)
    seguir(() => setPasso('fazer'), dur(f) + 300)
  }

  // Fim da estratégia: ninguém precisa ficar bem na hora. "Você tentou uma maneira de se cuidar. Quer mais um tempo ou quer ajuda?"
  function maisTempo() {
    setTempo(true)
    leitura.current = apresentar(t('A gente tentou um jeito de se cuidar. Quer mais um tempo, ajuda, ou vamos continuar?',
      'A gente tentou um jeito de se cuidar. Mais um tempo, ajuda, ou vamos continuar?'), TEMPO)
  }
  function escolherTempo(id: string) {
    leitura.current?.()
    setDestaque(-1)
    if (id === 'ajuda') return parar('ajuda') // o painel continua: depois da ajuda a criança escolhe de novo
    setTempo(false)
    if (id === 'seguir') return setPasso('transicao')
    const f = t('Tudo bem. Eu espero com você.', 'Tudo bem. Eu espero com vocês.')
    dizer(f)
    seguir(maisTempo, dur(f) + 5000) // ponytail: espera fixa; a estratégia não se repete (cada Palco guarda o próprio estado)
  }

  // Pausa e Ajuda: comunicação funcional. A cena fica coberta e calada; ao voltar, o Lumi repete a última fala.
  function parar(tipo: keyof typeof PARADA) {
    pausar(true)
    setParada(tipo)
    falar(PARADA[tipo], false)
  }
  const voltar = () => (setParada(undefined), pausar(false))

  // --- teatro: controle pelo teclado / passador de slides
  function avancar() {
    if (proximo) return (setProximo(undefined), proximo())
    acao.current?.()
  }
  useEffect(() => {
    if (!teatro) return
    const tecla = (e: KeyboardEvent) => {
      const k = e.key
      const n = /^[1-9]$/.test(k) ? +k - 1 : -1
      const segue = [' ', 'Enter', 'ArrowRight', 'PageDown'].includes(k)
      if (parada && (segue || k === 'Escape')) voltar()
      else if (tempo && (segue || TEMPO[n])) escolherTempo(segue ? 'seguir' : TEMPO[n][0])
      else if (segue) avancar()
      else if (['ArrowLeft', 'PageUp', 'r', 'R'].includes(k)) falarDeNovo()
      else if (k === 'v' || k === 'V') setMudo(alternarVoz())
      else if (k === 'Escape') onSair()
      else if (passo === 'emocao' && cen.emocoes[n]) escolherEmocao(cen.emocoes[n][0], cen.emocoes[n][1])
      else if (passo === 'estrategia' && cen.estrategias[n]) escolherEstrategia(cen.estrategias[n][0], cen.estrategias[n][1])
      else return
      e.preventDefault() // senão espaço/Enter também "clica" no botão que estiver em foco
    }
    addEventListener('keydown', tecla)
    return () => removeEventListener('keydown', tecla)
  }) // sem deps: re-registra a cada render para enxergar o estado atual

  const Palco = cen.Palco
  return (
    <div className={`tela ${teatro ? 'teatro' : ''}`} style={{ backgroundImage: 'url(/bg/sala-azul.jpg)' }}>
      <Palco ctx={ctx} />

      {doMotor(passo) && <div className="veu" />}
      {passo === 'emocao' && <Lumi pose="triste_pensativo" cor={cor} x={70} y={190} h={470} />}
      {passo === 'estrategia' && <Lumi pose="pensando" cor={cor} x={70} y={190} h={470} />}
      {passo === 'conseguimos' && <Lumi pose={tchau ? 'acenando' : 'comemorando'} cor={cor} x={90} y={160} h={500} className={tchau ? '' : 'pulo'} />}
      {(passo === 'emocao' || passo === 'estrategia') && <Balao texto={fala} x={470} y={150} w={620} />}

      {passo === 'emocao' && (
        <div className="painel escolhas" style={{ left: 520, top: 330, width: 620 }}>
          {cen.emocoes.map(([id, nome], i) => (
            <button key={id} className={`opcao emocao ${emocao === id ? 'escolhida' : ''} ${destaque === i ? 'destaque' : ''}`}
              disabled={!!emocao && emocao !== id} onClick={() => escolherEmocao(id, nome)}>
              <img src={`/ui/emocao-${id}.webp`} alt="" /><span>{nome}</span>
            </button>
          ))}
        </div>
      )}

      {passo === 'estrategia' && (
        <div className="painel escolhas" style={{ left: 470, top: 300, width: 740 }}>
          {cen.estrategias.map(([id, nome], i) => (
            <button key={id} className={`opcao estrategia ${estrategia === id ? 'escolhida' : ''} ${destaque === i ? 'destaque' : ''}`}
              disabled={!!estrategia && estrategia !== id} onClick={() => escolherEstrategia(id, nome)}>
              <img src={cartaoEstrategia(id)} alt="" /><span>{nome}</span>
            </button>
          ))}
        </div>
      )}

      {passo === 'conseguimos' && (
        <div className="painel final" style={{ left: 600, top: 130, width: 620 }}>
          <h1 className="titulo">A gente fez junto!</h1>
          {/* o sentimento diminui, não some: a mesma carinha, menor (não "calmo") */}
          <div className="arco">
            <figure><img src={`/ui/emocao-${cen.alvo}.webp`} alt="" /><figcaption>Antes</figcaption></figure>
            <span className="arco-seta"><Icone nome="seta" /></span>
            <figure className="menor"><img src={`/ui/emocao-${cen.alvo}.webp`} alt="" /><figcaption>Agora: um pouquinho</figcaption></figure>
            <figure className="adesivo"><img src={cen.card} alt="" /><figcaption>Novo adesivo!</figcaption></figure>
          </div>
        </div>
      )}
      {/* a pergunta final também fica escrita: é o roteiro de conversa para o adulto */}
      {passo === 'conseguimos' && <Balao texto={fala} x={600} y={560} w={620} />}

      {tempo && (
        <>
          <div className="veu" />
          <div className="painel tempo">
            {TEMPO.map(([id, nome], i) => (
              <Botao key={id} tom={id === 'seguir' ? 'sol' : 'principal'} className={destaque === i ? 'destaque' : ''} onClick={() => escolherTempo(id)}>
                <Icone nome={id === 'seguir' ? 'seta' : (id as 'tempo' | 'ajuda')} />{nome}
              </Botao>
            ))}
          </div>
        </>
      )}

      {/* comandos fixos, sempre no mesmo lugar, com ícone e palavra (no teatro ficam escondidos) */}
      <div className="comandos esquerda"><Comando icone="casa" nome="Sair" onClick={onSair} /></div>
      <div className="comandos">
        <Comando icone="som" nome="De novo" onClick={falarDeNovo} />
        <Comando icone="pausa" nome="Pausa" onClick={() => parar('pausa')} />
        <Comando icone="ajuda" nome="Ajuda" onClick={() => parar('ajuda')} />
      </div>

      {parada && (
        <div className="parada">
          <Lumi pose={parada === 'pausa' ? 'respirando' : 'acenando'} cor={cor} x={110} y={170} h={480} />
          <div className="painel parada-painel">
            <span className="parada-icone"><Icone nome={parada} /></span>
            <h1 className="titulo">{parada === 'pausa' ? 'Pausa' : 'Ajuda'}</h1>
            <p>{PARADA[parada]}</p>
            <Botao tom="sol" onClick={voltar}>Voltar<Icone nome="play" /></Botao>
          </div>
        </div>
      )}

      {/* HUD discreto pra professora: a cena está parada esperando ela avançar / a voz está desligada */}
      {teatro && (
        <div className="teatro-hud">
          {mudo && <span>voz desligada (V)</span>}
          {(proximo || passo === 'abertura') && <span className="seguir"><Icone nome="seta" /></span>}
        </div>
      )}
    </div>
  )
}

// Os 3 cards do cenário 1 são da equipe (webp); os novos foram desenhados em SVG no mesmo estilo (canvas Doop).
export const cartaoEstrategia = (id: string) => `/ui/estrategia-${id}.${['respirar', 'contar', 'tchau'].includes(id) ? 'webp' : 'svg'}`
