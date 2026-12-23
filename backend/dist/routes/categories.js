"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoriesRoutes = categoriesRoutes;
const prisma_1 = require("../lib/prisma");
const validators_1 = require("../lib/validators");
async function categoriesRoutes(app) {
    // GET /api/categories
    app.get('/api/categories', async () => {
        const categories = await prisma_1.prisma.category.findMany({
            orderBy: [{ type: 'asc' }, { name: 'asc' }],
        });
        return categories;
    });
    // GET /api/categories/:id
    app.get('/api/categories/:id', async (request, reply) => {
        const { id } = request.params;
        const category = await prisma_1.prisma.category.findUnique({ where: { id } });
        if (!category) {
            return reply.status(404).send({ error: 'Categoria não encontrada' });
        }
        return category;
    });
    // POST /api/categories
    app.post('/api/categories', async (request, reply) => {
        const parsed = validators_1.createCategorySchema.safeParse(request.body);
        if (!parsed.success) {
            return reply.status(400).send({ error: parsed.error.flatten() });
        }
        const category = await prisma_1.prisma.category.create({
            data: parsed.data,
        });
        return reply.status(201).send(category);
    });
    // PUT /api/categories/:id
    app.put('/api/categories/:id', async (request, reply) => {
        const { id } = request.params;
        const parsed = validators_1.updateCategorySchema.safeParse(request.body);
        if (!parsed.success) {
            return reply.status(400).send({ error: parsed.error.flatten() });
        }
        const existing = await prisma_1.prisma.category.findUnique({ where: { id } });
        if (!existing) {
            return reply.status(404).send({ error: 'Categoria não encontrada' });
        }
        const category = await prisma_1.prisma.category.update({
            where: { id },
            data: parsed.data,
        });
        return category;
    });
    // DELETE /api/categories/:id
    app.delete('/api/categories/:id', async (request, reply) => {
        const { id } = request.params;
        const existing = await prisma_1.prisma.category.findUnique({ where: { id } });
        if (!existing) {
            return reply.status(404).send({ error: 'Categoria não encontrada' });
        }
        // Verificar se há transações vinculadas
        const transactionsCount = await prisma_1.prisma.transaction.count({ where: { categoryId: id } });
        if (transactionsCount > 0) {
            return reply.status(400).send({ error: 'Não é possível excluir categoria com transações vinculadas' });
        }
        await prisma_1.prisma.category.delete({ where: { id } });
        return reply.status(204).send();
    });
}
//# sourceMappingURL=categories.js.map