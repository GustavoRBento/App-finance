import { FastifyInstance } from 'fastify'
import { prisma } from '../lib/prisma'
import { createCategorySchema, updateCategorySchema, archiveCategorySchema } from '../lib/validators'

export async function categoriesRoutes(app: FastifyInstance) {
  // GET /api/categories
  app.get('/api/categories', async (request) => {
    const { includeArchived } = request.query as { includeArchived?: string }
    const categories = await prisma.category.findMany({
      where: includeArchived === 'true' ? {} : { archived: false },
      orderBy: [{ type: 'asc' }, { name: 'asc' }],
    })
    return categories
  })

  // GET /api/categories/:id
  app.get('/api/categories/:id', async (request, reply) => {
    const { id } = request.params as { id: string }
    const category = await prisma.category.findUnique({ where: { id } })
    if (!category) {
      return reply.status(404).send({ error: 'Categoria não encontrada' })
    }
    return category
  })

  // POST /api/categories
  app.post('/api/categories', async (request, reply) => {
    const parsed = createCategorySchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ error: parsed.error.flatten() })
    }

    const category = await prisma.category.create({
      data: parsed.data,
    })
    return reply.status(201).send(category)
  })

  // PUT /api/categories/:id
  app.put('/api/categories/:id', async (request, reply) => {
    const { id } = request.params as { id: string }
    const parsed = updateCategorySchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ error: parsed.error.flatten() })
    }

    const existing = await prisma.category.findUnique({ where: { id } })
    if (!existing) {
      return reply.status(404).send({ error: 'Categoria não encontrada' })
    }

    const category = await prisma.category.update({
      where: { id },
      data: parsed.data,
    })
    return category
  })

  // PATCH /api/categories/:id/archive
  app.patch('/api/categories/:id/archive', async (request, reply) => {
    const { id } = request.params as { id: string }
    const parsed = archiveCategorySchema.safeParse(request.body)
    if (!parsed.success) {
      return reply.status(400).send({ error: parsed.error.flatten() })
    }

    const existing = await prisma.category.findUnique({ where: { id } })
    if (!existing) {
      return reply.status(404).send({ error: 'Categoria não encontrada' })
    }

    const category = await prisma.category.update({
      where: { id },
      data: { archived: parsed.data.archived },
    })
    return category
  })

  // DELETE /api/categories/:id
  app.delete('/api/categories/:id', async (request, reply) => {
    const { id } = request.params as { id: string }
    const { force } = request.query as { force?: string }
    const existing = await prisma.category.findUnique({ where: { id } })
    if (!existing) {
      return reply.status(404).send({ error: 'Categoria não encontrada' })
    }

    // Verificar se há transações vinculadas
    const transactionsCount = await prisma.transaction.count({ where: { categoryId: id } })

    if (transactionsCount > 0 && force !== 'true') {
      // Se tem transações e não forçou, arquiva em vez de excluir
      const category = await prisma.category.update({
        where: { id },
        data: { archived: true },
      })
      return reply.status(200).send({
        ...category,
        message: 'Categoria possui movimentações vinculadas. Foi arquivada para preservar o histórico.',
      })
    }

    // Exclusão definitiva (sem transações ou force=true)
    await prisma.category.delete({ where: { id } })
    return reply.status(204).send()
  })
}