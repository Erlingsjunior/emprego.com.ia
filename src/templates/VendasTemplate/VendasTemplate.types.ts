import type { z } from 'zod'
import type { vendasSchema } from './VendasTemplate.schema'

export type VendasTemplateProps = z.infer<typeof vendasSchema>
