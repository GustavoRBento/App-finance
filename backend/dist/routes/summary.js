"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.summaryRoutes = summaryRoutes;
const prisma_1 = require("../lib/prisma");
const validators_1 = require("../lib/validators");
async function summaryRoutes(app) {
    // GET /api/summary?month=YYYY-MM
    app.get('/api/summary', async (request, reply) => {
        const parsed = validators_1.summaryQuerySchema.safeParse(request.query);
        if (!parsed.success) {
            return reply.status(400).send({ error: parsed.error.flatten() });
        }
        const { month } = parsed.data;
        const start = new Date(`${month}-01`);
        const end = new Date(start);
        end.setMonth(end.getMonth() + 1);
        // Buscar todas as transações do mês
        const transactions = await prisma_1.prisma.transaction.findMany({
            where: {
                date: { gte: start, lt: end },
            },
            include: { category: true },
        });
        // Calcular totais
        let totalIncome = 0;
        let totalExpense = 0;
        const byCategory = {};
        for (const t of transactions) {
            const amount = t.amountCents;
            if (t.type === 'income') {
                totalIncome += amount;
            }
            else {
                totalExpense += amount;
            }
            const key = t.categoryId;
            if (!byCategory[key]) {
                byCategory[key] = {
                    name: t.category.name,
                    type: t.category.type,
                    color: t.category.color || '#6366f1',
                    icon: t.category.icon || 'tag',
                    total: 0,
                };
            }
            byCategory[key].total += amount;
        }
        // Converter para array e ordenar
        const categories = Object.entries(byCategory)
            .map(([categoryId, data]) => ({ categoryId, ...data }))
            .sort((a, b) => b.total - a.total);
        return {
            month,
            totalIncome,
            totalExpense,
            balance: totalIncome - totalExpense,
            categories,
            transactionsCount: transactions.length,
        };
    });
}
//# sourceMappingURL=summary.js.map