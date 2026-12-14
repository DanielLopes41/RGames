import { FastifyInstance } from 'fastify'
import { CreateAdminController } from '../controllers/auth-controller'
import { loginRequired } from '@/infra/middlewares/loginRequired'
import { adminRequired } from '@/infra/middlewares/adminRequired'

export function adminRoutes(app: FastifyInstance) {
  app.post(
    '/admin',
    { preHandler: [loginRequired, adminRequired] },
    CreateAdminController,
  )
}
