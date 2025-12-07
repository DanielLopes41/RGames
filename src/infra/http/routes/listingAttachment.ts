import { FastifyInstance } from 'fastify'
import { uploadListingAttachmentController } from '../controllers/listing-attachment-controller'
import { loginRequired } from '@/infra/middlewares/loginRequired'

export function listingRoutes(app: FastifyInstance) {
  app.post(
    '/listingAttachment',
    { preHandler: [loginRequired] },
    uploadListingAttachmentController,
  )
}
