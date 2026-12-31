import { readdirSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { PAGINA, PRECO } from '@/config'

const pasta = 'src/templates/VendasTemplate/secoes'
const texto = readdirSync(pasta).map((f) => readFileSync(`${pasta}/${f}`, 'utf8')).join('\n')

it('os botões levam ao pagamento', () => expect(PAGINA.linkCompra).toMatch(/^https:\/\/.+\/comprar\/emprego-com-ia$/))
it('só anuncia os dois preços cadastrados no QIAO', () => {
  expect(PRECO).toEqual({ cheio: 'R$ 29,90', rapido: 'R$ 24,90' })
  const precos = new Set([...texto.matchAll(/R\$\s?(\d+,\d{2})/g)].map((m) => m[1]))
  // Preço nenhum escrito à mão: todos vêm da configuração ou da loja.
  expect([...precos]).toEqual([])
  expect(texto).toContain('relógio de 20 minutos')
  expect(texto).not.toMatch(/versão completa|versão normal/i)
})
it('não sobrou nada do modo de teste', () => expect(texto).not.toMatch(/modo de teste|simulad|gravando este vídeo/i))
it('promete só o que o guia de 49 páginas entrega', () => {
  expect(texto).not.toMatch(/7 capítulos|10\+ anos|pioneiro|tela por tela|e-mail do recrutador volta/i)
  expect(texto).toMatch(/O LinkedIn não permite que programas de terceiros/)
})
it('anos de experiência: 8+ em tudo', () => expect(texto).not.toMatch(/\b[1-7]\+/))
