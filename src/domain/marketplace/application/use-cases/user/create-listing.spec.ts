import { expect, test, describe, beforeEach } from 'vitest'
import { InMemoryListingRepository } from '../../repositories/in-memory/in-memory-listing-repository'
import { CreateListingUseCase } from './create-listing'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { CreateCustomerUseCase } from '../costumer/create-customer'
import { CreateAdminUseCase } from '../admin/create-admin'
import { AdStatus } from '../../../enterprise/entities/listing'
import { InMemoryListingAttachmentRepository } from '../../repositories/in-memory/in-memory-listing-attachments-repository'
import { ListingAttachment } from '../../../enterprise/entities/listing-attachment'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'

describe('CreateListingUseCase', () => {
  let listingRepository: InMemoryListingRepository
  let userRepository: InMemoryUserRepository
  let listingAttachmentRepository: InMemoryListingAttachmentRepository
  let createListingUseCase: CreateListingUseCase

  beforeEach(() => {
    listingRepository = new InMemoryListingRepository()
    userRepository = new InMemoryUserRepository()
    listingAttachmentRepository = new InMemoryListingAttachmentRepository()
    createListingUseCase = new CreateListingUseCase(
      listingRepository,
      userRepository,
      listingAttachmentRepository,
    )
  })

  test('create a listing by customer', async () => {
    const customer = await new CreateCustomerUseCase(userRepository).execute({
      email: 'testemail@example.com',
      password: 'test12421',
    })

    await listingAttachmentRepository.create(
      ListingAttachment.create(
        { url: 'http://example.com/1', userId: customer.id },
        new UniqueEntityID('1'),
      ),
    )
    await listingAttachmentRepository.create(
      ListingAttachment.create(
        { url: 'http://example.com/2', userId: customer.id },
        new UniqueEntityID('2'),
      ),
    )

    const listing = await createListingUseCase.execute({
      description: 'Test description',
      price: 19,
      rentalDurationMonths: 6,
      title: 'Test Listing',
      userId: customer.id,
      loginMethod: 'email',
      attachmentsIds: ['1', '2'],
    })

    expect(listingRepository.items[0]).toEqual(listing)
    expect(
      listingRepository.items[0].attachments.currentItems.map((att) =>
        att.id.toValue(),
      ),
    ).toEqual(['1', '2'])
  })

  test('listing created by admin should be auto-approved', async () => {
    const admin = await new CreateAdminUseCase(userRepository).execute({
      email: 'testemail@example.com',
      password: 'test12421',
    })

    await listingAttachmentRepository.create(
      ListingAttachment.create(
        { url: 'http://example.com/1', userId: admin.id },
        new UniqueEntityID('1'),
      ),
    )
    await listingAttachmentRepository.create(
      ListingAttachment.create(
        { url: 'http://example.com/2', userId: admin.id },
        new UniqueEntityID('2'),
      ),
    )

    const listing = await createListingUseCase.execute({
      description: 'Test description',
      price: 19,
      rentalDurationMonths: 6,
      title: 'Test Listing',
      userId: admin.id,
      loginMethod: 'email',
      attachmentsIds: ['1', '2'],
    })

    expect(listingRepository.items[0]).toEqual(listing)
    expect(listingRepository.items[0].status).toEqual(AdStatus.approved)
    expect(
      listingRepository.items[0].attachments.currentItems.map((att) =>
        att.id.toValue(),
      ),
    ).toEqual(['1', '2'])
  })
})
