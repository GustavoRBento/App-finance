import { z } from 'zod'

export const createCategorySchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').max(50),
  description: z.string().max(200).optional(),
  type: z.enum(['income', 'expense']),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
  icon: z.string().max(30).optional(),
})

export const updateCategorySchema = createCategorySchema.partial()

export const archiveCategorySchema = z.object({
  archived: z.boolean(),
})

export const createTransactionSchema = z.object({
  description: z.string().min(1, 'Descrição é obrigatória').max(100),
  amountCents: z.number().int().positive('Valor deve ser positivo'),
  type: z.enum(['income', 'expense']),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data deve estar no formato YYYY-MM-DD'),
  categoryId: z.string().cuid('ID da categoria inválido'),
})

export const updateTransactionSchema = createTransactionSchema.partial()

export const summaryQuerySchema = z.object({
  month: z.string().regex(/^\d{4}-\d{2}$/, 'Mês deve estar no formato YYYY-MM'),
})