import { describe, it, expect, beforeEach } from 'vitest'
import { InMemoryListingAttachmentRepository } from '../../repositories/in-memory/in-memory-listing-attachments-repository'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { DeleteListingAttachmentUseCase } from './delete-listing-attachment'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { ListingAttachment } from '../../../enterprise/entities/listing-attachment'
import { CreateCustomerUseCase } from '../costumer/create-customer'
import { NotAllowedError } from '../errors/not-allowed-error'
import { ResourceNotFoundError } from '../errors/resource-not-found-error'

describe('DeleteListingAttachmentUseCase', () => {
  let listingAttachmentRepository: InMemoryListingAttachmentRepository
  let userRepository: InMemoryUserRepository
  let deleteListingAttachmentUseCase: DeleteListingAttachmentUseCase
  let customerId: UniqueEntityID

  beforeEach(async () => {
    listingAttachmentRepository = new InMemoryListingAttachmentRepository()
    userRepository = new InMemoryUserRepository()
    deleteListingAttachmentUseCase = new DeleteListingAttachmentUseCase(
      listingAttachmentRepository,
      userRepository,
    )
    const customer = await new CreateCustomerUseCase(userRepository).execute({
      email: 'test@example.com',
      password: 'Test123456',
    })
    customerId = customer.id
  })

  it('deve deletar o attachment se o usuário for dono', async () => {
    const attachment = ListingAttachment.create(
      {
        url: 'http://example.com/att.jpg',
        userId: customerId,
      },
      new UniqueEntityID('att1'),
    )
    await listingAttachmentRepository.create(attachment)

    await deleteListingAttachmentUseCase.execute(attachment.id, customerId)
    expect(listingAttachmentRepository.items.length).toBe(0)
  })

  it('deve retornar erro se o attachment não existir', async () => {
    const result = await deleteListingAttachmentUseCase.execute(
      new UniqueEntityID('notfound'),
      customerId,
    )
    expect(result).toBeInstanceOf(ResourceNotFoundError)
  })

  it('deve lançar erro se o usuário não for dono nem admin', async () => {
    const attachment = ListingAttachment.create(
      {
        url: 'http://example.com/att.jpg',
        userId: customerId,
      },
      new UniqueEntityID('att2'),
    )
    await listingAttachmentRepository.create(attachment)
    const otherUserId = new UniqueEntityID('other-user')
    await expect(
      deleteListingAttachmentUseCase.execute(attachment.id, otherUserId),
    ).rejects.toBeInstanceOf(NotAllowedError)
  })
})
