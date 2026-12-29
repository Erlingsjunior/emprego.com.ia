import { z } from 'zod'

export const vendasSchema = z.object({
  linkCompleta: z.string(),
  linkNormal: z.string(),
  /** Endereço de incorporação. Vazio = a seção do vídeo não aparece. */
  videoUrl: z.string(),
})
