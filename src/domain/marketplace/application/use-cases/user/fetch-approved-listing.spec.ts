import { expect, test } from 'vitest'
import { InMemoryListingRepository } from '../../repositories/in-memory/in-memory-listing-repository'
import { CreateListingUseCase } from './create-listing'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { CreateAdminUseCase } from '../admin/create-admin'
import { AdStatus } from '../../../enterprise/entities/listing'
import { FetchApprovedListingsUseCase } from './fetch-approved-listings'
import { CreateCustomerUseCase } from '../costumer/create-customer'
import { InMemoryListingAttachmentRepository } from '../../repositories/in-memory/in-memory-listing-attachments-repository'

test('fetch only approved listings', async () => {
  const listingRepository = new InMemoryListingRepository()
  const userRepository = new InMemoryUserRepository()
  const listingAttachmentRepository = new InMemoryListingAttachmentRepository()
  const sut = new FetchApprovedListingsUseCase(listingRepository)
  const customer = await new CreateCustomerUseCase(userRepository).execute({
    email: 'emailExample@email.com',
    password: 'test124215121',
  })
  const createListingUseCase = new CreateListingUseCase(
    listingRepository,
    userRepository,
    listingAttachmentRepository,
  )
  const createAdminUseCase = new CreateAdminUseCase(userRepository)

  const admin = await createAdminUseCase.execute({
    email: 'testExample@gmail.com',
    password: 'test124512521',
  })

  const listing1 = await createListingUseCase.execute({
    description: 'Test description 1',
    price: 19,
    rentalDurationMonths: 6,
    title: 'Listing 1',
    userId: admin.id,
    loginMethod: 'email',
    attachmentsIds: ['1', '2'],
  })

  const listing2 = await createListingUseCase.execute({
    description: 'Test description 2',
    price: 25,
    rentalDurationMonths: 12,
    title: 'Listing 2',
    userId: admin.id,
    loginMethod: 'email',
    attachmentsIds: ['3', '4'],
  })

  await createListingUseCase.execute({
    description: 'Not approved listing',
    price: 10,
    rentalDurationMonths: 3,
    title: 'Pending listing',
    userId: customer.id,
    loginMethod: 'email',
    attachmentsIds: ['5'],
  })

  // Test default pagination (should return first 20 or less)
  const listingsDefault = await sut.execute()
  expect(Array.isArray(listingsDefault)).toBe(true)

  // Test custom pagination (perPage = 1)
  const listingsPage1 = await sut.execute({ page: 1, perPage: 1 })
  expect(listingsPage1.length).toBe(1)
  const listingsPage2 = await sut.execute({ page: 2, perPage: 1 })
  expect(listingsPage2.length).toBe(1)

  // Test all approved listings (no pagination)
  const allListings = await sut.execute({ page: 1, perPage: 20 })
  expect(allListings).toHaveLength(2)
  expect(allListings.every((l) => l.status === AdStatus.approved)).toBe(true)
  expect(allListings.map((l) => l.id)).toEqual([listing1.id, listing2.id])
})
