'use client'

import { PRECO } from '@/config'
import { useNoPrazo } from '@/hooks/usePrazo'

/** No prazo: preço cheio riscado e o menor do lado, em qualquer forma de pagamento. Depois: o menor, só no Pix. */
export function Preco() {
  if (!useNoPrazo()) return <span className="whitespace-nowrap">{PRECO.rapido} no Pix</span>
  return (
    <span className="whitespace-nowrap">
      <s className="mr-[0.35em] text-[0.75em] font-bold opacity-65"><span className="sr-only">preço normal </span>{PRECO.cheio}</s>
      <span className="sr-only">, agora </span>{PRECO.rapido}
    </span>
  )
}

/** Deixa claro quanto custa em cada forma de pagamento. */
export function CondicaoDoPreco() {
  return (
    <p className="mt-2 font-bold text-[var(--accent)]">
      {useNoPrazo() ? `No Pix ou no cartão, enquanto o relógio corre. Depois: ${PRECO.rapido} no Pix, ${PRECO.cheio} no cartão.` : `No cartão, ${PRECO.cheio}.`}
    </p>
  )
}
