import { expect, test, describe, beforeEach } from 'vitest'
import { InMemoryListingRepository } from '../../repositories/in-memory/in-memory-listing-repository'
import { CreateListingUseCase } from '../user/create-listing'
import { UpdatelistingapprovalUseCase } from './update-listing-approval'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { CreateAdminUseCase } from './create-admin'
import { AdStatus } from '../../../enterprise/entities/listing'
import { CreateCustomerUseCase } from '../costumer/create-customer'
import { InMemoryListingAttachmentRepository } from '../../repositories/in-memory/in-memory-listing-attachments-repository'

describe('Update listing approval use case', () => {
  let listingRepository: InMemoryListingRepository
  let listingAttachmentRepository: InMemoryListingAttachmentRepository
  let userRepository: InMemoryUserRepository
  let createListingUseCase: CreateListingUseCase
  let createAdminUseCase: CreateAdminUseCase
  let createCustomerUseCase: CreateCustomerUseCase
  let updatelistingapprovalUseCase: UpdatelistingapprovalUseCase

  beforeEach(() => {
    listingRepository = new InMemoryListingRepository()
    userRepository = new InMemoryUserRepository()
    listingAttachmentRepository = new InMemoryListingAttachmentRepository()
    createListingUseCase = new CreateListingUseCase(
      listingRepository,
      userRepository,
      listingAttachmentRepository,
    )
    createAdminUseCase = new CreateAdminUseCase(userRepository)
    createCustomerUseCase = new CreateCustomerUseCase(userRepository)
    updatelistingapprovalUseCase = new UpdatelistingapprovalUseCase(
      listingRepository,
      userRepository,
    )
  })

  test('Approve listing status', async () => {
    const admin = await createAdminUseCase.execute({
      email: 'test4Example@gmail.com',
      password: 'test12345',
    })

    const customer = await createCustomerUseCase.execute({
      email: 'testExample@gmail.com',
      password: 'test12421521',
    })

    const listing = await createListingUseCase.execute({
      description: 'Test description',
      price: 19,
      rentalDurationMonths: 6,
      title: 'Test Listing',
      userId: customer.id,
      loginMethod: 'email',
      attachmentsIds: ['1', '2'],
    })

    await updatelistingapprovalUseCase.execute({
      adminId: admin.id,
      listingId: listing.id,
      status: AdStatus.approved,
    })

    expect(listingRepository.items[0]).toEqual(listing)
    expect(listingRepository.items[0].status).toBe(AdStatus.approved)
  })

  test('Reprove listing status', async () => {
    const admin = await createAdminUseCase.execute({
      email: 'test2Example@email.com',
      password: 'test12421125',
    })
    const customer = await createCustomerUseCase.execute({
      email: 'test1Example@gmail.com',
      password: 'test12421521',
    })
    const listing = await createListingUseCase.execute({
      description: 'Test description',
      price: 19,
      rentalDurationMonths: 6,
      title: 'Test Listing',
      userId: customer.id,
      loginMethod: 'email',
      attachmentsIds: ['1', '2'],
    })

    await updatelistingapprovalUseCase.execute({
      adminId: admin.id,
      listingId: listing.id,
      status: AdStatus.refused,
    })

    expect(listingRepository.items[0]).toEqual(listing)
    expect(listingRepository.items[0].status).toBe(AdStatus.refused)
  })
})
