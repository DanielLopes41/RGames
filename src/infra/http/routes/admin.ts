import { FastifyInstance } from 'fastify'
import { CreateAdminController } from '../controllers/auth-controller'

export function adminRoutes(app: FastifyInstance) {
  app.post('/admin', CreateAdminController)
}
