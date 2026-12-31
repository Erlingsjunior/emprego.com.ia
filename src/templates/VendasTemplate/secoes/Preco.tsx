'use client'

import { PRECO } from '@/config'
import { useNoPrazo, usePromocao } from '@/hooks/usePrazo'

/** No prazo: preço cheio riscado e o menor do lado, em qualquer forma de pagamento. Depois: o menor, só no Pix. */
export function Preco() {
  const promocao = usePromocao()
  if (!useNoPrazo()) return <span className="whitespace-nowrap">{PRECO.rapido} no Pix</span>
  return (
    <span className="whitespace-nowrap">
      <s className="mr-[0.35em] text-[0.75em] font-bold opacity-65"><span className="sr-only">preço normal </span>{PRECO.cheio}</s>
      <span className="sr-only">, agora </span>{promocao?.preco ?? PRECO.rapido}
    </span>
  )
}

/** Deixa claro quanto custa em cada forma de pagamento. */
export function CondicaoDoPreco() {
  const promocao = usePromocao()
  const noPrazo = useNoPrazo()
  return (
    <p className="mt-2 font-bold text-[var(--accent)]">
      {promocao ? `${promocao.nome}: no Pix ou no cartão, ${promocao.prazo}. Depois: ${PRECO.rapido} no Pix, ${PRECO.cheio} no cartão.` : noPrazo ? `No Pix ou no cartão, enquanto o relógio corre. Depois: ${PRECO.rapido} no Pix, ${PRECO.cheio} no cartão.` : `No cartão, ${PRECO.cheio}.`}
    </p>
  )
}

/** Resposta da pergunta sobre o relógio. */
export function ExplicacaoDoPreco() {
  const promocao = usePromocao()
  return (
    <>
      {promocao && `Agora vale a ${promocao.nome}: ${promocao.preco} no Pix ou no cartão, ${promocao.prazo}. O relógio mostra quanto falta para ela acabar. Fora da promoção, funciona assim: `}
      Quando você entra no site pela primeira vez, começa um relógio de 20 minutos. Dentro dele, você paga {PRECO.rapido} no Pix ou no cartão. Depois, continua {PRECO.rapido} no Pix, e no
      cartão passa a {PRECO.cheio}. O produto é o mesmo: o guia em PDF e os 6 prompts preenchidos com a sua carreira.
    </>
  )
}
