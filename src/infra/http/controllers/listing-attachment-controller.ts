import { FastifyRequest, FastifyReply } from 'fastify'
import { makeCreateListingAttachmentUseCase } from '../factories/make-create-listing-attachment-use-case'
import { uploadToCloudinary } from '@/infra/cloudinary/cloudinary-service'

export async function uploadListingAttachmentController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const createListingAttachmentUseCase = makeCreateListingAttachmentUseCase()
  const file = await request.file()
  if (!file) {
    return reply.status(400).send({ error: 'No file uploaded' })
  }
  const buffer = await file.toBuffer()
  const { url, fileName } = await uploadToCloudinary(buffer, file.filename)

  if (!request.userId) {
    return reply.status(401).send({ error: 'Unauthorized: userId missing' })
  }

  await createListingAttachmentUseCase.execute({
    userId: request.userId,
    url,
  })
  return reply.status(201).send({ url, fileName })
}
