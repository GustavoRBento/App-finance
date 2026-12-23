"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const fastify_1 = __importDefault(require("fastify"));
const cors_1 = __importDefault(require("@fastify/cors"));
const categories_1 = require("./routes/categories");
const transactions_1 = require("./routes/transactions");
const summary_1 = require("./routes/summary");
const app = (0, fastify_1.default)({ logger: true });
async function start() {
    // CORS
    await app.register(cors_1.default, {
        origin: true,
        credentials: true,
    });
    // Health check
    app.get('/health', async () => ({ status: 'ok', timestamp: new Date().toISOString() }));
    // Rotas da API
    await app.register(categories_1.categoriesRoutes);
    await app.register(transactions_1.transactionsRoutes);
    await app.register(summary_1.summaryRoutes);
    // Error handler global
    app.setErrorHandler((error, request, reply) => {
        request.log.error(error);
        if (error.validation) {
            return reply.status(400).send({ error: 'Dados inválidos', details: error.validation });
        }
        return reply.status(500).send({ error: 'Erro interno do servidor' });
    });
    const port = Number(process.env.PORT) || 3001;
    const host = process.env.HOST || '0.0.0.0';
    try {
        await app.listen({ port, host });
        console.log(`🚀 Servidor rodando em http://${host}:${port}`);
        console.log(`📊 Health check: http://${host}:${port}/health`);
    }
    catch (err) {
        app.log.error(err);
        process.exit(1);
    }
}
start();
//# sourceMappingURL=index.js.map