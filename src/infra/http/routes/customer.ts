import { FastifyInstance } from 'fastify'
import { CreateCustomerController } from '../controllers/auth-controller'

export function customerRoutes(app: FastifyInstance) {
  app.post('/customer', CreateCustomerController)
}
