import type { Metadata } from 'next'
import { PAGINA } from '@/config'
import { VendasTemplate } from '@/templates/VendasTemplate'

const titulo = 'Emprego com IA: como funciona e quanto custa'
const descricao = 'Guia passo a passo do Erling Sriubas para montar um agente de IA que vigia os posts de recrutadores no LinkedIn e ajuda você a aplicar primeiro.'

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: '/emprego/guia' },
  openGraph: { title: titulo, description: descricao, locale: 'pt_BR', type: 'website', images: ['/emprego/fissura-capa.webp'] },
}

export default function Page() {
  return <VendasTemplate {...PAGINA} />
}
