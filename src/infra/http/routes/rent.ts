import { FastifyInstance } from 'fastify'
import {
  FetchActiveRentsController,
  RentListingController,
} from '../controllers/rent-controller'
import { loginRequired } from '@/infra/middlewares/loginRequired'

export function rentRoutes(app: FastifyInstance) {
  app.get('/rents', { preHandler: [loginRequired] }, FetchActiveRentsController)

  app.post(
    '/rent/listing',
    { preHandler: [loginRequired] },
    RentListingController,
  )
}
