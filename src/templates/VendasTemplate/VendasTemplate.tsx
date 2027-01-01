import { estilos as s } from './VendasTemplate.styles'
import type { VendasTemplateProps } from './VendasTemplate.types'
import { BarraDeCompra } from './secoes/BarraDeCompra'
import { ComoFunciona } from './secoes/ComoFunciona'
import { Pacote } from './secoes/Pacote'
import { PaginasReais } from './secoes/PaginasReais'
import { Perguntas } from './secoes/Perguntas'
import { Problema } from './secoes/Problema'
import { QuemFez } from './secoes/QuemFez'
import { Relogio } from './secoes/Relogio'
import { Resgate } from './secoes/Resgate'
import { Rodape } from './secoes/Rodape'
import { Topo } from './secoes/Topo'

/** Página única: o vídeo abre, a venda vem logo embaixo e o botão leva direto ao pagamento. */
export function VendasTemplate({ linkCompra }: VendasTemplateProps) {
  return (
    <div className={s.tela}>
      <Relogio />
      <Resgate linkCompra={linkCompra} />
      <main>
        <Topo linkCompra={linkCompra} />
        <Problema />
        <ComoFunciona />
        <PaginasReais />
        <Pacote linkCompra={linkCompra} />
        <QuemFez />
        <Perguntas linkCompra={linkCompra} />
      </main>
      <Rodape />
      <BarraDeCompra href={linkCompra} rotulo="QUERO O GUIA →" />
    </div>
  )
}
