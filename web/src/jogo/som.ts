// Voz + efeitos sonoros (WebAudio). Feedback sempre em 2 canais (R-IHC05).
// Voz: se todas as frases da fala têm áudio gravado em /voz (tools/vozes.py), toca os arquivos, frase por frase,
// com uma pausa entre elas. Senão, usa a voz do sistema (speechSynthesis pt-BR), como antes.
let ultima = ''
let voz: SpeechSynthesisVoice | undefined
const acharVoz = () => {
  const vs = speechSynthesis.getVoices().filter((v) => v.lang.replace('_', '-').startsWith('pt-BR'))
  voz = vs.find((v) => /francisca|maria|luciana|female|feminina/i.test(v.name)) ?? vs[0]
}
acharVoz()
speechSynthesis.onvoiceschanged = acharVoz

// Mesma regra do tools/vozes.py: a chave de uma frase ignora maiúsculas e a pontuação do fim.
export const frases = (texto: string) => texto.trim().split(/(?<=[.!?…])\s+/)
export const chave = (frase: string) => frase.toLowerCase().replace(/\s+/g, ' ').replace(/[\s.!?…,:;]+$/, '').trim()
const PAUSA_FRASE = 300
let gravadas: Record<string, { f: string; ms: number }> = {}
// Baixa todos os áudios logo no início (~4 MB): pela rede, um mp3 que demora a chegar começaria atrasado e a fala
// seguinte cortaria o fim dele. Enquanto não baixou, toca direto do servidor.
const prontos: Record<string, string> = {}
fetch('/voz/falas.json').then((r) => (r.ok ? r.json() : {})).then((m: typeof gravadas) => {
  gravadas = m
  for (const { f } of Object.values(m)) fetch(`/voz/${f}`).then((r) => r.blob()).then((b) => (prontos[f] = URL.createObjectURL(b))).catch(() => {})
}).catch(() => {})
const audios = (texto: string) => {
  const fs = frases(texto).map((f) => gravadas[chave(f)])
  return fs.every(Boolean) ? (fs as { f: string; ms: number }[]) : undefined
}

// Preferências do adulto (tela "Para o adulto"): voz, efeitos e música se desligam separados.
const PREF = 'lumi-som'
const pref: { voz: boolean; efeitos: boolean; musica: boolean } = { voz: true, efeitos: true, musica: true, ...JSON.parse(localStorage.getItem(PREF) ?? '{}') }
export const preferencias = () => ({ ...pref })
export function ajustar(p: Partial<typeof pref>) {
  Object.assign(pref, p)
  localStorage.setItem(PREF, JSON.stringify(pref))
  if (!pref.voz) calar()
  musica()
}

// Teatro: a professora pode desligar a voz e fazer ela mesma a voz do Lumi (o balão continua como roteiro).
let mudo = false
export const estaMudo = () => mudo
export const alternarVoz = () => ((mudo = !mudo) && calar(), mudo)

// Pausa (botão da criança): cala tudo; ao voltar, o Lumi repete a última fala.
let pausado = false
export function pausar(p: boolean, repetir = true) {
  pausado = p
  musica()
  if (p) calar()
  else if (repetir) falarDeNovo()
}

let tocando: HTMLAudioElement | undefined
let vez = 0 // cada fala nova invalida a sequência anterior

// lembrar=false: fala avulsa (leitura de opção) que o "ouvir de novo" não deve repetir no lugar da pergunta.
export function falar(texto: string, lembrar = true) {
  if (lembrar) ultima = texto
  calar()
  if (mudo || !pref.voz || (pausado && lembrar)) return // na pausa só fala a tela de pausa (avulsa)
  falandoAte = Date.now() + dur(texto)
  musica()
  setTimeout(musica, dur(texto))
  const gravado = audios(texto)
  if (gravado) {
    const minha = ++vez
    const tocar = (i: number) => {
      if (minha !== vez || i >= gravado.length) return
      tocando = new Audio(prontos[gravado[i].f] ?? `/voz/${gravado[i].f}`)
      tocando.dataset.voz = gravado[i].f // identifica a frase (ajuda a achar falas cortadas)
      // a próxima frase entra quando esta termina de ser falada (ms), sem esperar o silêncio do fim do arquivo
      setTimeout(() => tocar(i + 1), gravado[i].ms + PAUSA_FRASE)
      tocando.play().catch(() => {})
    }
    return tocar(0)
  }
  const u = new SpeechSynthesisUtterance(texto)
  u.lang = 'pt-BR'
  if (voz) u.voice = voz
  u.rate = 0.9
  u.pitch = 1.2
  speechSynthesis.speak(u)
}
export const falarDeNovo = () => ultima && falar(ultima)
export function calar() {
  vez++
  falandoAte = 0
  musica()
  tocando?.pause()
  speechSynthesis.cancel()
}
// Duração da fala, usada para encadear a cena. Com áudio gravado é a duração real; sem ele, estimada
// (ponytail: onend do Chrome não é confiável).
export function dur(texto: string) {
  const g = audios(texto)
  return g ? g.reduce((s, a) => s + a.ms + PAUSA_FRASE, 500) : 900 + texto.length * 70 // folga: a fala seguinte nunca corta esta
}

let ctx: AudioContext | undefined

// Música de fundo: "Happy Lullaby" (cynicmusic, CC0, opengameart.org/content/happy-lullaby-song17). Bem baixa,
// mais baixa ainda enquanto o Lumi fala, e some na pausa. Começa no primeiro toque (o navegador exige um gesto).
const MUSICA = 0.08, MUSICA_FALA = 0.03
let fundo: GainNode | undefined
let falandoAte = 0
function musica() {
  if (!fundo) return
  const alvo = !pref.musica || pausado ? 0 : Date.now() < falandoAte ? MUSICA_FALA : MUSICA
  fundo.gain.setTargetAtTime(alvo, fundo.context.currentTime, 0.4) // sobe e desce devagar, sem susto
}
async function iniciarMusica() {
  removeEventListener('pointerdown', iniciarMusica)
  removeEventListener('keydown', iniciarMusica)
  const c = (ctx ??= new AudioContext())
  c.resume()
  const buf = await fetch('/musica.mp3').then((r) => r.arrayBuffer()).then((b) => c.decodeAudioData(b)).catch(() => undefined)
  if (!buf) return
  fundo = c.createGain()
  fundo.gain.value = 0
  const src = c.createBufferSource()
  src.buffer = buf
  src.loop = true // WebAudio repete sem a falha que o <audio loop> deixa no mp3
  src.connect(fundo).connect(c.destination)
  src.start()
  musica()
}
addEventListener('pointerdown', iniciarMusica)
addEventListener('keydown', iniciarMusica)
function tom(freq: number, inicio: number, dura: number, tipo: OscillatorType = 'sine', vol = 0.2, ataque = 0.02) {
  if (!pref.efeitos || pausado) return
  ctx ??= new AudioContext()
  const t = ctx.currentTime + inicio
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = tipo
  o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + ataque)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dura)
  o.connect(g).connect(ctx.destination)
  o.start(t)
  o.stop(t + dura + 0.05)
}

// Ruído suave (chuva, palmas da festa). ponytail: volumes baixos de propósito: o cenário "barulho demais" é para crianças sensíveis a som.
function ruido(inicio: number, dura: number, vol: number, corte = 1200) {
  if (!pref.efeitos || pausado) return
  ctx ??= new AudioContext()
  const t = ctx.currentTime + inicio
  const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dura), ctx.sampleRate)
  const d = buf.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  const src = ctx.createBufferSource()
  const f = ctx.createBiquadFilter()
  const g = ctx.createGain()
  src.buffer = buf
  f.type = 'lowpass'
  f.frequency.value = corte
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + dura * 0.2)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dura)
  src.connect(f).connect(g).connect(ctx.destination)
  src.start(t)
}

export const sfx = {
  toque: () => (tom(660, 0, 0.09), tom(990, 0.05, 0.12)),
  bloco: () => tom(300, 0, 0.14, 'triangle', 0.25),
  // sino e festa entram devagar e baixos: nenhum som de susto (parecer da psicologia, sugestão 5)
  sino: () => (tom(784, 0, 1.6, 'sine', 0.16, 0.18), tom(1047, 0.4, 1.8, 'sine', 0.12, 0.18)),
  festa: () => [523, 659, 784, 1047].forEach((f, i) => tom(f, i * 0.14, 0.4, 'sine', 0.09, 0.06)),
  respira: (subindo: boolean) => tom(subindo ? 392 : 294, 0, 3.2, 'sine', 0.07),
  chuva: () => ruido(0, 3, 0.05, 900),
  palmas: () => [0, 0.2, 0.4, 0.55, 0.7, 0.9, 1.05, 1.2].forEach((s) => ruido(s, 0.09, 0.07, 3000)),
  nota: (freq: number) => tom(freq, 0, 0.45, 'triangle', 0.18),
  vira: () => (tom(520, 0, 0.12), tom(390, 0.1, 0.18)),
}
