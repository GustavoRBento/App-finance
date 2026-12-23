import 'dotenv/config'
import Fastify from 'fastify'
import cors from '@fastify/cors'
import { categoriesRoutes } from './routes/categories'
import { transactionsRoutes } from './routes/transactions'
import { summaryRoutes } from './routes/summary'

const app = Fastify({ logger: true })

async function start() {
  // CORS
  await app.register(cors, {
    origin: true,
    credentials: true,
  })

  // Health check
  app.get('/health', async () => ({ status: 'ok', timestamp: new Date().toISOString() }))

  // Rotas da API
  await app.register(categoriesRoutes)
  await app.register(transactionsRoutes)
  await app.register(summaryRoutes)

  // Error handler global
  app.setErrorHandler((error, request, reply) => {
    request.log.error(error)
    if (error.validation) {
      return reply.status(400).send({ error: 'Dados inválidos', details: error.validation })
    }
    return reply.status(500).send({ error: 'Erro interno do servidor' })
  })

  const port = Number(process.env.PORT) || 3001
  const host = process.env.HOST || '0.0.0.0'

  try {
    await app.listen({ port, host })
    console.log(`🚀 Servidor rodando em http://${host}:${port}`)
    console.log(`📊 Health check: http://${host}:${port}/health`)
  } catch (err) {
    app.log.error(err)
    process.exit(1)
  }
}

start()