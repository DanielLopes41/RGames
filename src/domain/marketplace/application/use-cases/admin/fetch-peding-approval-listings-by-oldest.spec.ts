import { expect, test } from 'vitest'
import { InMemoryListingRepository } from '../../repositories/in-memory/in-memory-listing-repository'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { CreateAdminUseCase } from '../admin/create-admin'
import { CreateListingUseCase } from '../user/create-listing'
import { AdStatus, Listing } from '../../../enterprise/entities/listing'
import { CreateCustomerUseCase } from '../costumer/create-customer'
import { FetchPendingApprovalListingsByOldestUseCase } from './fetch-peding-approval-listings-by-oldest'
import { InMemoryListingAttachmentRepository } from '../../repositories/in-memory/in-memory-listing-attachments-repository'

test('should fetch only pending listings ordered from oldest to newest', async () => {
  const listingRepository = new InMemoryListingRepository()
  const userRepository = new InMemoryUserRepository()
  const listingAttachmentRepository = new InMemoryListingAttachmentRepository()
  const createCustomer = new CreateCustomerUseCase(userRepository)
  const createAdmin = new CreateAdminUseCase(userRepository)
  const createListing = new CreateListingUseCase(
    listingRepository,
    userRepository,
    listingAttachmentRepository,
  )

  const sut = new FetchPendingApprovalListingsByOldestUseCase(listingRepository)

  const { id: customerId } = await createCustomer.execute({
    email: 'example@gmail.com',
    password: '1325112fasf',
  })

  const { id: adminId } = await createAdmin.execute({
    email: 'testExample@gmail.com',
    password: 'test12345',
  })

  await createListing.execute({
    title: 'Listing 1',
    description: 'Test description 1',
    price: 19,
    rentalDurationMonths: 6,
    userId: adminId,
    loginMethod: 'email',
    attachmentsIds: ['1', '2'],
  })

  await createListing.execute({
    title: 'Listing 2',
    description: 'Test description 2',
    price: 25,
    rentalDurationMonths: 12,
    userId: adminId,
    loginMethod: 'email',
    attachmentsIds: ['3', '4'],
  })

  const { id: listingId1 } = await createListing.execute({
    title: 'Pending listing 1',
    description: 'Pending',
    price: 30,
    rentalDurationMonths: 5,
    userId: customerId,
    loginMethod: 'email',
    attachmentsIds: ['5'],
  })

  const { id: listingId2 } = await createListing.execute({
    title: 'Pending listing 2',
    description: 'Pending again',
    price: 10,
    rentalDurationMonths: 3,
    userId: customerId,
    loginMethod: 'email',
    attachmentsIds: ['6'],
  })

  // Test default pagination
  const pendingListingsDefault = await sut.execute()
  expect(Array.isArray(pendingListingsDefault)).toBe(true)

  // Test custom pagination (perPage = 1)
  const pendingListingsPage1 = await sut.execute({ page: 1, perPage: 1 })
  expect(pendingListingsPage1.length).toBe(1)
  const pendingListingsPage2 = await sut.execute({ page: 2, perPage: 1 })
  expect(pendingListingsPage2.length).toBe(1)

  // Test all pending listings (no pagination)
  const allPendingListings = await sut.execute({ page: 1, perPage: 20 })
  expect(allPendingListings).toHaveLength(2)
  expect(
    allPendingListings.every(
      (listing: Listing) => listing.status === AdStatus.awaiting,
    ),
  ).toBe(true)
  expect(allPendingListings.map((listing: Listing) => listing.id)).toEqual([
    listingId1,
    listingId2,
  ])
})
