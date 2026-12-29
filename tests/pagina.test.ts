import { readdirSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { PAGINA } from '@/config'

const pasta = 'src/templates/VendasTemplate/secoes'
const texto = readdirSync(pasta).map((f) => readFileSync(`${pasta}/${f}`, 'utf8')).join('\n')

it('os botões levam ao pagamento de cada versão', () => {
  expect(PAGINA.linkNormal).toMatch(/^https:\/\/.+\/comprar\/emprego-com-ia$/)
  expect(PAGINA.linkCompleta).toBe(`${PAGINA.linkNormal}?versao=completa`)
})
it('só anuncia os dois preços cadastrados no QIAO', () => {
  const precos = new Set([...texto.matchAll(/R\$\s?(\d+,\d{2})/g)].map((m) => m[1]))
  expect([...precos].sort()).toEqual(['0,66', '19,90', '24,89', '4,99'])
})
it('não sobrou nada do modo de teste', () => expect(texto).not.toMatch(/modo de teste|simulad|gravando este vídeo/i))
it('promete só o que o guia de 49 páginas entrega', () => {
  expect(texto).not.toMatch(/7 capítulos|10\+ anos|pioneiro|tela por tela|e-mail do recrutador volta/i)
  expect(texto).toMatch(/O LinkedIn não permite que programas de terceiros/)
})
