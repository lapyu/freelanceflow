import Fastify from 'fastify'
import cors from '@fastify/cors'
import rateLimit from '@fastify/rate-limit'

const server = Fastify({
  logger: {
    level: process.env.LOG_LEVEL ?? 'info',
  },
})

async function bootstrap() {
  // Plugins
  await server.register(cors, {
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
    credentials: true,
  })

  await server.register(rateLimit, {
    max: 100,
    timeWindow: '1 minute',
  })

  // Health check
  server.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() }
  })

  // TODO: Register route plugins here
  // await server.register(import('./routes/users'), { prefix: '/api/users' })
  // await server.register(import('./routes/transactions'), { prefix: '/api/transactions' })
  // await server.register(import('./routes/invoices'), { prefix: '/api/invoices' })

  const port = Number(process.env.PORT ?? 3001)
  const host = process.env.HOST ?? '0.0.0.0'

  await server.listen({ port, host })
  server.log.info(`FreelanceFlow API running on http://${host}:${port}`)
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err)
  process.exit(1)
})
