import { estilos as s } from './VendasTemplate.styles'
import type { VendasTemplateProps } from './VendasTemplate.types'
import { Abertura } from './secoes/Abertura'
import { Autor } from './secoes/Autor'
import { BarraDeCompra } from './secoes/BarraDeCompra'
import { CapaAbertura } from './secoes/CapaAbertura'
import { CapaProva } from './secoes/CapaProva'
import { Conta } from './secoes/Conta'
import { Conteudo } from './secoes/Conteudo'
import { Dor } from './secoes/Dor'
import { Fecho } from './secoes/Fecho'
import { Navegacao } from './secoes/Navegacao'
import { Oferta } from './secoes/Oferta'
import { Perguntas } from './secoes/Perguntas'
import { PorDentro } from './secoes/PorDentro'
import { Relogio } from './secoes/Relogio'
import { Resgate } from './secoes/Resgate'
import { Rodape } from './secoes/Rodape'
import { SecaoVideo } from './secoes/SecaoVideo'
import { Segredo } from './secoes/Segredo'
import { Sistema } from './secoes/Sistema'

/** Primeira página: mostra o problema. */
export function CapaVendas(props: VendasTemplateProps) {
  return (
    <div className={s.tela}>
      <Relogio />
      <main>
        <CapaAbertura linkCompra={props.linkCompra} />
        <CapaProva />
      </main>
      <Rodape />
      <BarraDeCompra href="/emprego/guia" rotulo="VER A SOLUÇÃO →" />
    </div>
  )
}

/** Página de venda: mostra a solução, quem ensina e o preço. */
export function VendasTemplate(props: VendasTemplateProps) {
  return (
    <div className={s.tela}>
      <Relogio />
      <Resgate linkCompra={props.linkCompra} />
      <Navegacao linkCompra={props.linkCompra} />
      <main>
        <Abertura linkCompra={props.linkCompra} />
        <SecaoVideo linkCompra={props.linkCompra} />
        <Dor linkCompra={props.linkCompra} />
        <Segredo linkCompra={props.linkCompra} />
        <Sistema linkCompra={props.linkCompra} />
        <Conteudo linkCompra={props.linkCompra} />
        <PorDentro linkCompra={props.linkCompra} />
        <Autor linkCompra={props.linkCompra} />
        <Conta linkCompra={props.linkCompra} />
        <Oferta linkCompra={props.linkCompra} />
        <Perguntas />
        <Fecho linkCompra={props.linkCompra} />
      </main>
      <Rodape />
      <BarraDeCompra href={props.linkCompra} rotulo="QUERO APLICAR PRIMEIRO →" />
    </div>
  )
}
