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
import { Rodape } from './secoes/Rodape'
import { SecaoVideo } from './secoes/SecaoVideo'
import { Segredo } from './secoes/Segredo'
import { Sistema } from './secoes/Sistema'

/** Primeira página: mostra o problema. */
export function CapaVendas(props: VendasTemplateProps) {
  return (
    <div className={s.tela}>
      <main>
        <CapaAbertura linkCompleta={props.linkCompleta} />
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
      <Navegacao linkCompleta={props.linkCompleta} />
      <main>
        <Abertura linkCompleta={props.linkCompleta} />
        <SecaoVideo linkCompleta={props.linkCompleta} />
        <Dor linkCompleta={props.linkCompleta} />
        <Segredo linkCompleta={props.linkCompleta} />
        <Sistema linkCompleta={props.linkCompleta} />
        <Conteudo linkCompleta={props.linkCompleta} />
        <PorDentro linkCompleta={props.linkCompleta} />
        <Autor linkCompleta={props.linkCompleta} />
        <Conta linkCompleta={props.linkCompleta} />
        <Oferta linkCompleta={props.linkCompleta} linkNormal={props.linkNormal} />
        <Perguntas />
        <Fecho linkCompleta={props.linkCompleta} />
      </main>
      <Rodape />
      <BarraDeCompra href={props.linkCompleta} rotulo="QUERO APLICAR PRIMEIRO →" />
    </div>
  )
}
