"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.summaryQuerySchema = exports.updateTransactionSchema = exports.createTransactionSchema = exports.updateCategorySchema = exports.createCategorySchema = void 0;
const zod_1 = require("zod");
exports.createCategorySchema = zod_1.z.object({
    name: zod_1.z.string().min(1, 'Nome é obrigatório').max(50),
    description: zod_1.z.string().max(200).optional(),
    type: zod_1.z.enum(['income', 'expense']),
    color: zod_1.z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
    icon: zod_1.z.string().max(30).optional(),
});
exports.updateCategorySchema = exports.createCategorySchema.partial();
exports.createTransactionSchema = zod_1.z.object({
    description: zod_1.z.string().min(1, 'Descrição é obrigatória').max(100),
    amountCents: zod_1.z.number().int().positive('Valor deve ser positivo'),
    type: zod_1.z.enum(['income', 'expense']),
    date: zod_1.z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Data deve estar no formato YYYY-MM-DD'),
    categoryId: zod_1.z.string().cuid('ID da categoria inválido'),
});
exports.updateTransactionSchema = exports.createTransactionSchema.partial();
exports.summaryQuerySchema = zod_1.z.object({
    month: zod_1.z.string().regex(/^\d{4}-\d{2}$/, 'Mês deve estar no formato YYYY-MM'),
});
//# sourceMappingURL=validators.js.map