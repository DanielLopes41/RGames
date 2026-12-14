import 'dotenv/config'
import fastifyCors from '@fastify/cors'
import fastifyMultipart from '@fastify/multipart'
import fastify from 'fastify'
import fastifyJwt from '@fastify/jwt'
import fastifyCookie from '@fastify/cookie'
import './jobs/expire-rents-job'
import { env } from 'process'
import { adminRoutes } from './infra/http/routes/admin'
import { customerRoutes } from './infra/http/routes/customer'
import { listingRoutes } from './infra/http/routes/listing'
import { rentRoutes } from './infra/http/routes/rent'
import { globalUserRoutes } from './infra/http/routes/user'
import { stripeWebhookRoutes } from './infra/http/routes/stripe-webhook'

export const app = fastify({ logger: false })

const allowedOrigins = env.CORS_ORIGIN
  ? env.CORS_ORIGIN.split(',').map((origin) => origin.trim())
  : ['http://localhost:3000']

app.register(fastifyCors, {
  origin: allowedOrigins,
  credentials: true,
})
if (!env.JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is not defined')
}
app.register(fastifyCookie)

app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
})
app.register(fastifyMultipart)

app.setErrorHandler((error, _, reply) => {
  if (reply.statusCode >= 400) {
    reply.send(error)
    return
  }
  reply.status(500).send({ message: 'Internal server error' })
})
app.get('/health', async () => {
  return { status: 'ok' }
})

const routes = [
  adminRoutes,
  customerRoutes,
  listingRoutes,
  rentRoutes,
  globalUserRoutes,
  stripeWebhookRoutes,
]
routes.forEach((route) => {
  app.register(route)
})
