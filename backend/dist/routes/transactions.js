"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transactionsRoutes = transactionsRoutes;
const prisma_1 = require("../lib/prisma");
const validators_1 = require("../lib/validators");
async function transactionsRoutes(app) {
    // GET /api/transactions
    app.get('/api/transactions', async (request) => {
        const { month, categoryId, type } = request.query;
        const where = {};
        if (month) {
            const start = new Date(`${month}-01`);
            const end = new Date(start);
            end.setMonth(end.getMonth() + 1);
            where.date = { gte: start, lt: end };
        }
        if (categoryId)
            where.categoryId = categoryId;
        if (type)
            where.type = type;
        const transactions = await prisma_1.prisma.transaction.findMany({
            where,
            include: { category: true },
            orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
        });
        return transactions;
    });
    // GET /api/transactions/:id
    app.get('/api/transactions/:id', async (request, reply) => {
        const { id } = request.params;
        const transaction = await prisma_1.prisma.transaction.findUnique({
            where: { id },
            include: { category: true },
        });
        if (!transaction) {
            return reply.status(404).send({ error: 'Transação não encontrada' });
        }
        return transaction;
    });
    // POST /api/transactions
    app.post('/api/transactions', async (request, reply) => {
        const parsed = validators_1.createTransactionSchema.safeParse(request.body);
        if (!parsed.success) {
            return reply.status(400).send({ error: parsed.error.flatten() });
        }
        // Verificar se categoria existe
        const category = await prisma_1.prisma.category.findUnique({
            where: { id: parsed.data.categoryId },
        });
        if (!category) {
            return reply.status(400).send({ error: 'Categoria não encontrada' });
        }
        // Verificar se tipo da transação bate com tipo da categoria
        if (category.type !== parsed.data.type) {
            return reply.status(400).send({
                error: `Tipo da transação (${parsed.data.type}) deve ser igual ao tipo da categoria (${category.type})`,
            });
        }
        const createData = {
            description: parsed.data.description,
            amountCents: parsed.data.amountCents,
            type: parsed.data.type,
            date: new Date(parsed.data.date + 'T00:00:00'),
            category: { connect: { id: parsed.data.categoryId } },
        };
        const transaction = await prisma_1.prisma.transaction.create({
            data: createData,
            include: { category: true },
        });
        return reply.status(201).send(transaction);
    });
    // PUT /api/transactions/:id
    app.put('/api/transactions/:id', async (request, reply) => {
        const { id } = request.params;
        const parsed = validators_1.updateTransactionSchema.safeParse(request.body);
        if (!parsed.success) {
            return reply.status(400).send({ error: parsed.error.flatten() });
        }
        const existing = await prisma_1.prisma.transaction.findUnique({ where: { id } });
        if (!existing) {
            return reply.status(404).send({ error: 'Transação não encontrada' });
        }
        // Se mudando categoria, validar
        if (parsed.data.categoryId) {
            const category = await prisma_1.prisma.category.findUnique({
                where: { id: parsed.data.categoryId },
            });
            if (!category) {
                return reply.status(400).send({ error: 'Categoria não encontrada' });
            }
            const type = parsed.data.type ?? existing.type;
            if (category.type !== type) {
                return reply.status(400).send({
                    error: `Tipo da transação (${type}) deve ser igual ao tipo da categoria (${category.type})`,
                });
            }
        }
        const updateData = {};
        if (parsed.data.description)
            updateData.description = parsed.data.description;
        if (parsed.data.amountCents)
            updateData.amountCents = parsed.data.amountCents;
        if (parsed.data.type)
            updateData.type = parsed.data.type;
        if (parsed.data.date)
            updateData.date = new Date(parsed.data.date + 'T00:00:00');
        if (parsed.data.categoryId)
            updateData.category = { connect: { id: parsed.data.categoryId } };
        const transaction = await prisma_1.prisma.transaction.update({
            where: { id },
            data: updateData,
            include: { category: true },
        });
        return transaction;
    });
    // DELETE /api/transactions/:id
    app.delete('/api/transactions/:id', async (request, reply) => {
        const { id } = request.params;
        const existing = await prisma_1.prisma.transaction.findUnique({ where: { id } });
        if (!existing) {
            return reply.status(404).send({ error: 'Transação não encontrada' });
        }
        await prisma_1.prisma.transaction.delete({ where: { id } });
        return reply.status(204).send();
    });
}
//# sourceMappingURL=transactions.js.map