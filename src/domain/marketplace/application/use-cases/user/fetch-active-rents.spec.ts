import { expect, test } from 'vitest'
import { InMemoryListingRepository } from '../../repositories/in-memory/in-memory-listing-repository'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { InMemoryRentRepository } from '../../repositories/in-memory/in-memory-rent-repository'
import { FetchActiveRentsUseCase } from './fetch-active-rents-use-case'
import { Customer } from '../../../enterprise/entities/customer'
import { CreateListingUseCase } from './create-listing'
import { Rent } from '../../../enterprise/entities/rent'
import { InMemoryListingAttachmentRepository } from '../../repositories/in-memory/in-memory-listing-attachments-repository'

test('fetch only active rents from costumer', async () => {
  const listingRepository = new InMemoryListingRepository()
  const userRepository = new InMemoryUserRepository()
  const rentRepository = new InMemoryRentRepository()
  const listingAttachmentRepository = new InMemoryListingAttachmentRepository()
  const createListingUseCase = new CreateListingUseCase(
    listingRepository,
    userRepository,
    listingAttachmentRepository,
  )
  const sut = new FetchActiveRentsUseCase(rentRepository)
  const seller = await userRepository.createCustomer(
    Customer.create({
      email: 'emailExample@email.com',
      passwordHash: 'a111111111111111111111111111111111111',
    }),
  )
  const customer = await userRepository.createCustomer(
    Customer.create({
      email: 'CreateEmailExample@email.com',
      passwordHash: 'a111111111111111111111111111111111111',
    }),
  )
  const listing = await createListingUseCase.execute({
    description: 'Test description',
    price: 19,
    rentalDurationMonths: 6,
    title: 'Test Listing',
    userId: seller.id,
    loginMethod: 'email',
    attachmentsIds: ['1', '2'],
  })
  await createListingUseCase.execute({
    description: 'Test2',
    price: 19,
    rentalDurationMonths: 6,
    title: 'Test Listing',
    userId: seller.id,
    loginMethod: 'email',
    attachmentsIds: ['1', '2'],
  })
  const rent = Rent.create({
    listingId: listing.id,
    userId: customer.id,
    rentedDays: 30,
  })
  rentRepository.create(rent)
  const rents = await sut.execute(customer.id)

  expect(rents.every((l) => l.status === 'ACTIVE')).toBe(true)
  expect(rents.map((l) => l.listingId)).toEqual([listing.id])
})
