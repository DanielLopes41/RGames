import { FastifyReply, FastifyRequest } from 'fastify'
import { makeRentListingUseCase } from '../factories/make-rent-listing-use-case'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import z from 'zod'
import { makeFetchActiveRentsUseCase } from '../factories/make-fetch-active-rents-use-case'

export async function RentListingController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const rentListingSchema = z.object({
      listingId: z.string(),
    })
    const data = rentListingSchema.parse(request.body)
    if (!request.userId) {
      return reply.status(401).send({ message: 'Unauthorized: userId missing' })
    }
    const rentListingUseCase = makeRentListingUseCase()
    const result = await rentListingUseCase.execute({
      listingId: new UniqueEntityID(data.listingId),
      userId: request.userId,
    })
    if (result instanceof Error) {
      return reply.status(400).send({ message: result.message })
    }
    return reply
      .status(201)
      .send({ message: 'Listing rented successfully', rent: result })
  } catch (error) {
    return reply.status(400).send({
      message: 'Failed to rent listing',
      error: error instanceof Error ? error.message : error,
    })
  }
}

export async function FetchActiveRentsController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    if (!request.userId) {
      return reply.status(401).send({ message: 'Unauthorized: userId missing' })
    }
    const fetchActiveRentsUseCase = makeFetchActiveRentsUseCase()
    const result = await fetchActiveRentsUseCase.execute(request.userId)
    return reply.status(200).send({ rents: result })
  } catch (error) {
    return reply.status(400).send({
      message: 'Failed to fetch active rents',
      error: error instanceof Error ? error.message : error,
    })
  }
}
