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

export const app = fastify({ logger: false })

app.register(fastifyCors, {
  origin: '*',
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
const routes = [
  adminRoutes,
  customerRoutes,
  listingRoutes,
  rentRoutes,
  globalUserRoutes,
]
routes.forEach((route) => {
  app.register(route)
})
