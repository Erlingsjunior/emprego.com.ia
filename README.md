# Emprego com IA

Página de venda do guia "Emprego com IA: LinkedIn no Automático". Só mostra e convence: o pagamento, a entrega do PDF e o painel ficam no [QIAO](https://qiao.tisunami.com).

| Endereço | O que é |
|---|---|
| `/emprego` | Capa: o problema |
| `/emprego/guia` | Página de venda: solução, autor, preço e perguntas |

## Rodar (Git Bash)

```bash
npm install
npm run dev   # http://localhost:3001/emprego
```

## Mudar

- **Textos:** um arquivo por seção em `src/templates/VendasTemplate/secoes/`.
- **Preço:** mude no painel do QIAO **e** aqui. O teste `npm test` acusa preço diferente dos combinados.
- **Vídeo:** troque `public/video-guia.mp4` (e a imagem `video-guia.webp`). São 7 MB por pessoa que assiste.

## Publicar

É um projeto próprio na Netlify, sem segredo nenhum. No projeto do QIAO, a variável `PAGINA_EMPREGO_URL` recebe o endereço `.netlify.app` deste aqui. Assim a página aparece em `qiao.tisunami.com/emprego`.
