import { FastifyInstance } from 'fastify'
import {
  LoginController,
  RefreshTokenController,
} from '../controllers/auth-controller'

export function globalUserRoutes(app: FastifyInstance) {
  app.post('/sessions', LoginController)
  app.post('/auth/refresh', RefreshTokenController)
}
