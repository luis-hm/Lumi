import { useState } from 'react'
import { ajustar, preferencias } from './som'
import { Botao, Icone } from './ui'

// Orientação para pais e educadores (parecer da psicologia, sugestão 6). Abre segurando o logo por 2 s.
// Fica fora do tools/vozes.py: é texto para o adulto ler, não fala do Lumi.
const NA_SALA: [string, string, string][] = [
  ['Parar o que eu gosto', 'O que você faz quando precisa parar de brincar?', 'Uma caixa do depois: o brinquedo espera lá e a criança volta para ele.'],
  ['Mudou o plano', 'O que você faz quando o plano muda?', 'Agenda visual com o cartão de mudança, mostrado antes de a mudança acontecer.'],
  ['Esperar a vez', 'O que você faz enquanto espera a sua vez?', 'Ampulheta ou timer visual perto dos brinquedos disputados.'],
  ['Barulho demais', 'O que você faz quando tem barulho demais?', 'Abafador, cartão de pausa e cantinho da calma. Ensinar a pedir a pausa antes da crise.'],
]

export default function Adulto({ onSair }: { onSair: () => void }) {
  const [som, setSom] = useState(preferencias)
  const trocar = (k: 'voz' | 'efeitos' | 'musica') => (ajustar({ [k]: !som[k] }), setSom(preferencias()))
  return (
    <div className="tela adulto" style={{ backgroundImage: 'url(/bg/sala-azul.jpg)' }}>
      <div className="adulto-folha">
        <h1>Para o adulto</h1>
        <p className="destaque">
          O Lumi é um recurso para <b>brincar e conversar junto com um adulto</b>. Ele não é tratamento e não
          substitui a sua presença: a criança aprende a se regular com você, aos poucos.
        </p>

        <h2>Durante o jogo</h2>
        <ul>
          <li><b>Jogue ao lado.</b> Faça a estratégia junto (respire junto, conte nos dedos).</li>
          <li><b>Espere a resposta.</b> Depois de uma pergunta, conte até 5 em silêncio antes de ajudar.</li>
          <li><b>Comente, sem perguntar em sequência:</b> "Você escolheu respirar", "O Lumi está esperando".</li>
          <li><b>Não existe carinha certa.</b> A mesma situação não dá a mesma emoção em todo mundo. Aceite e nomeie.</li>
          <li><b>Todas as emoções podem.</b> O limite é para a ação: "Sentir raiva pode. Machucar, não."</li>
          <li>O Lumi termina "um pouquinho" triste de propósito: <b>a meta não é parar de sentir</b>.</li>
        </ul>

        <h2>Os botões da criança</h2>
        <p>
          <b>Sair</b> volta ao início · <b>De novo</b> repete a fala · <b>Pausa</b> para tudo e o Lumi espera ·
          {' '}<b>Ajuda</b> mostra um cartão para chamar você. No fim de cada estratégia, a criança escolhe entre
          {' '}<b>mais um tempo</b>, <b>pedir ajuda</b> ou <b>continuar</b>.
        </p>

        <h2>Depois do jogo: levar para a vida real</h2>
        <table>
          <thead><tr><th>Situação</th><th>Pergunta para conversar</th><th>Na sala ou em casa</th></tr></thead>
          <tbody>{NA_SALA.map(([s, p, o]) => <tr key={s}><td><b>{s}</b></td><td>{p}</td><td>{o}</td></tr>)}</tbody>
        </table>
        <p>Use as mesmas palavras do Lumi na hora real ("lembra do Lumi?"). Se a criança tem PEI, AEE ou terapeutas, combine com eles quais estratégias estão sendo ensaiadas.</p>

        <h2>Cuidados</h2>
        <ul>
          <li><b>Nunca use o jogo durante uma crise.</b> Primeiro acolha e garanta segurança. O Lumi é para ensaiar com a criança calma.</li>
          <li>Se a criança se angustiar com o Lumi triste, pare, acolha e volte outro dia.</li>
        </ul>

        <h2>Som</h2>
        <div className="adulto-som">
          <button className={`chave ${som.voz ? 'ligada' : ''}`} onClick={() => trocar('voz')}><Icone nome="som" />Voz do Lumi: {som.voz ? 'ligada' : 'desligada'}</button>
          <button className={`chave ${som.efeitos ? 'ligada' : ''}`} onClick={() => trocar('efeitos')}><Icone nome="estrela" />Efeitos: {som.efeitos ? 'ligados' : 'desligados'}</button>
          <button className={`chave ${som.musica ? 'ligada' : ''}`} onClick={() => trocar('musica')}><Icone nome="musica" />Música: {som.musica ? 'ligada' : 'desligada'}</button>
        </div>
      </div>
      <Botao tom="sol" style={{ position: 'absolute', right: 40, bottom: 30 }} onClick={onSair}>Voltar<Icone nome="play" /></Botao>
    </div>
  )
}
