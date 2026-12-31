'use client'

import { useSyncExternalStore } from 'react'
import { z } from 'zod'
import { PRODUTO, QIAO } from '@/config'

const promocaoSchema = z.object({ promocao: z.object({ preco: z.number().int().positive(), nome: z.string(), chamada: z.string(), prazo: z.string(), restaMs: z.number().positive() }).nullable() })

/** Segundos que faltam para o preço menor acabar. Zero = preço cheio, inclusive enquanto a loja não respondeu. */
let resta = 0
let ligado = false
/** A loja confirmou que o tempo desta pessoa acabou. Diferente de ainda não ter respondido. */
let acabou = false
/** Promoção de data que a loja confirmou. Vale para todo mundo, no Pix e no cartão, até a hora marcada. */
export type Promocao = { preco: string; nome: string; chamada: string; prazo: string }
let promocao: Promocao | null = null
const ouvintes = new Set<() => void>()

/** O relógio é da loja (cookie assinado): atualizar a página não ganha tempo, e o pagamento cobra o mesmo preço mostrado aqui. */
async function ligar() {
  // O endereço da Netlify não divide o relógio com a loja: leva a pessoa para o endereço oficial.
  if (/^[^-]+(-[^-]+)*\.netlify\.app$/.test(location.hostname) && !location.hostname.includes('--')) {
    location.replace(`${QIAO}${location.pathname}${location.search}${location.hash}`)
    return
  }
  const r = await fetch('/api/prazo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ produto: PRODUTO, veio: document.referrer }) }).catch(() => null)
  const dados: unknown = r?.ok ? await r.json().catch(() => null) : null
  const daData = promocaoSchema.safeParse(dados).data?.promocao
  if (daData) promocao = { ...daData, preco: `R$ ${(daData.preco / 100).toFixed(2).replace('.', ',')}` }
  const ms = daData?.restaMs ?? (dados && typeof dados === 'object' && 'restaMs' in dados ? Number(dados.restaMs) : 0)
  if (!(ms > 0)) {
    acabou = Boolean(dados)
    ouvintes.forEach((avisar) => avisar())
    return
  }
  const fim = Date.now() + ms
  const contar = () => {
    resta = Math.max(0, Math.ceil((fim - Date.now()) / 1000))
    acabou = !resta
    if (!resta) promocao = null
    ouvintes.forEach((avisar) => avisar())
    if (!resta) clearInterval(relogio)
  }
  const relogio = setInterval(contar, 1000)
  contar()
}

function ouvir(avisar: () => void) {
  ouvintes.add(avisar)
  if (!ligado) {
    ligado = true
    void ligar()
  }
  return () => { ouvintes.delete(avisar) }
}

export const usePrazo = () => useSyncExternalStore(ouvir, () => resta, () => 0)
/** Só muda quando o prazo acaba: evita redesenhar todos os preços a cada segundo. */
export const useNoPrazo = () => useSyncExternalStore(ouvir, () => resta > 0, () => false)
export const usePromocao = () => useSyncExternalStore(ouvir, () => promocao, () => null)
export const useAcabou = () => useSyncExternalStore(ouvir, () => acabou, () => false)
