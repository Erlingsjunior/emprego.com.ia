/** Endereço do QIAO, onde ficam o pagamento, os termos e a ajuda. */
export const QIAO = (process.env.NEXT_PUBLIC_QIAO_URL ?? 'https://qiao.tisunami.com').replace(/\/$/, '')

export const PRODUTO = 'emprego-com-ia'

/** Os mesmos valores cadastrados no QIAO (scripts/semear.ts). Quem cobra é o QIAO. */
export const PRECO = { cheio: 'R$ 29,90', rapido: 'R$ 24,90' }

export const PAGINA = { linkCompra: `${QIAO}/comprar/${PRODUTO}` }
