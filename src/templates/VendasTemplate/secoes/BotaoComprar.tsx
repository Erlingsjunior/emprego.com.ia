import type { ReactNode } from 'react'
import { estilos as s } from '../VendasTemplate.styles'

export function BotaoComprar({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={s.comprar}>
      {children}
    </a>
  )
}
