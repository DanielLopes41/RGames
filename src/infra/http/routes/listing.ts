import { FastifyInstance } from 'fastify'
import {
  CreateListingController,
  DeleteListingController,
  EditListingController,
  FetchApprovedListingsController,
  FetchPendingListingsController,
} from '../controllers/listing-controllers'
import { loginRequired } from '@/infra/middlewares/loginRequired'
import { adminRequired } from '@/infra/middlewares/adminRequired'

export function listingRoutes(app: FastifyInstance) {
  app.post('/listing', { preHandler: [loginRequired] }, CreateListingController)
  app.put('/listing', { preHandler: [loginRequired] }, EditListingController)
  app.delete(
    '/listings/:listingId',
    { preHandler: [loginRequired] },
    DeleteListingController,
  )

  app.get('/listing', FetchApprovedListingsController)
  app.get(
    '/pending/listing',
    { preHandler: [loginRequired, adminRequired] },
    FetchPendingListingsController,
  )
}
