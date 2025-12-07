import { FastifyReply, FastifyRequest } from 'fastify'
import z from 'zod'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { makeCreateListingUseCase } from '../factories/make-create-listing-use-case'
import { makeDeleteListingUseCase } from '../factories/make-delete-listing-use-case'
import { makeEditListingUseCase } from '../factories/make-edit-listing-use-case'
import { makeFetchApprovedListingsUseCase } from '../factories/make-fetch-approved-listings-use-case'
import { makeFetchPendingListingsByOldestUseCase } from '../factories/make-fetch-pending-listings-by-oldest-use-case'

export async function FetchApprovedListingsController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const fetchValidRentsUseCase = makeFetchApprovedListingsUseCase()
    const result = await fetchValidRentsUseCase.execute()
    return reply.status(200).send({ listings: result })
  } catch (error) {
    return reply.status(400).send({
      message: 'Failed to fetch valid rents',
      error: error instanceof Error ? error.message : error,
    })
  }
}
export async function FetchPendingListingsController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const fetchValidRentsUseCase = makeFetchPendingListingsByOldestUseCase()
    const result = await fetchValidRentsUseCase.execute()
    return reply.status(200).send({ listings: result })
  } catch (error) {
    return reply.status(400).send({
      message: 'Failed to fetch valid rents',
      error: error instanceof Error ? error.message : error,
    })
  }
}
export async function EditListingController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const editListingSchema = z.object({
      listingId: z.string(),
      title: z.string().min(8).max(40),
      rentalDurationMonths: z.union([z.number()]),
      price: z.number(),
      description: z.string().min(20),
      loginMethod: z.string().min(15).max(500),
      attachmentsIds: z.array(z.string()),
    })
    const data = editListingSchema.parse(request.body)
    const editListingUseCase = makeEditListingUseCase()
    if (!request.userId) {
      return reply.status(401).send({ message: 'Unauthorized: userId missing' })
    }
    console.log(request.userId)
    const result = await editListingUseCase.execute({
      listingId: new UniqueEntityID(data.listingId),
      userId: request.userId,
      title: data.title,
      rentalDurationMonths: data.rentalDurationMonths,
      price: data.price,
      description: data.description,
      loginMethod: data.loginMethod,
      attachmentsIds: data.attachmentsIds,
    })
    if (result instanceof Error) {
      if (result.name === 'NotAllowedError') {
        return reply
          .status(403)
          .send({ message: 'You are not allowed to edit this listing.' })
      }
      if (result.name === 'ResourceNotFoundError') {
        return reply.status(404).send({ message: 'Listing not found.' })
      }
      return reply.status(400).send({ message: result.message })
    }

    return reply.status(200).send({
      message: 'Listing edited successfully',
      listing: {
        id: result.id.toString(),
        title: result.title,
        description: result.description,
        loginMethod: result.loginMethod,
        price: result.price,
        rentalDurationMonths: result.rentalDurationMonths,
        userIsAdmin: result.userIsAdmin,
        status: result.status,
        userId: result.userId.toString(),
        createdAt: result.createdAt,
        updatedAt: result.updatedAt,
      },
    })
  } catch (error) {
    console.log('PEGOU NO CATCH:', error)
    return reply.status(400).send({
      message: 'Failed to edit listing',
      error: error instanceof Error ? error.message : error,
    })
  }
}

export async function CreateListingController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const createListingSchema = z.object({
      description: z.string().min(20),
      price: z.number(),
      rentalDurationMonths: z.union([z.number()]),
      title: z.string().min(8).max(40),
      loginMethod: z.string().min(15).max(500),
      attachmentsIds: z.array(z.string()),
    })
    const data = createListingSchema.parse(request.body)
    const createListingUseCase = makeCreateListingUseCase()

    if (!request.userId) {
      return reply.status(401).send({ message: 'Unauthorized: userId missing' })
    }

    await createListingUseCase.execute({
      attachmentsIds: data.attachmentsIds,
      description: data.description,
      loginMethod: data.loginMethod,
      price: data.price,
      rentalDurationMonths: data.rentalDurationMonths,
      title: data.title,
      userId: request.userId,
    })

    return reply.status(201).send({ message: 'Listing created successfully' })
  } catch (error) {
    return reply.status(400).send({
      message: 'Failed to create listing',
      error: error instanceof Error ? error.message : error,
    })
  }
}

export async function DeleteListingController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const { listingId } = request.params as { listingId: string }
    const deleteListingUseCase = makeDeleteListingUseCase()

    if (!request.userId) {
      return reply.status(401).send({ message: 'Unauthorized: userId missing' })
    }

    const result = await deleteListingUseCase.execute(
      new UniqueEntityID(listingId),
      request.userId,
    )

    if (result instanceof Error) {
      if (result.name === 'NotAllowedError') {
        return reply
          .status(403)
          .send({ message: 'You are not allowed to delete this listing.' })
      }
      return reply.status(400).send({ message: result.message })
    }

    return reply.status(200).send({ message: 'Listing deleted successfully' })
  } catch (error) {
    return reply.status(400).send({
      message: 'Failed to delete listing',
      error: error instanceof Error ? error.message : error,
    })
  }
}
