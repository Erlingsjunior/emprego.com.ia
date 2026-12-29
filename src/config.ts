/** Endereço do QIAO, onde ficam o pagamento, os termos e a ajuda. */
export const QIAO = (process.env.NEXT_PUBLIC_QIAO_URL ?? 'https://qiao.tisunami.com').replace(/\/$/, '')

const PRODUTO = 'emprego-com-ia'

export const PAGINA = {
  linkNormal: `${QIAO}/comprar/${PRODUTO}`,
  linkCompleta: `${QIAO}/comprar/${PRODUTO}?versao=completa`,
}
