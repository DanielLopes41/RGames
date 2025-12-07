import { expect, describe, beforeEach, it, vi } from 'vitest'
import { UniqueEntityID } from '../../../../../core/entities/unique-entity-id'
import { ResourceNotFoundError } from '../errors/resource-not-found-error'
import { UserRepository } from '../../repositories/user-repository'
import { ListingRepository } from '../../repositories/listing-repository'
import { RentListingUseCase } from './rent-listing-use-case'
import { Listing } from '../../../enterprise/entities/listing'
import { Customer } from '../../../enterprise/entities/customer'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { InMemoryListingRepository } from '../../repositories/in-memory/in-memory-listing-repository'
export const stripeServiceMock = {
  createCheckoutSession: vi.fn().mockResolvedValue({
    url: 'https://checkout.stripe.com/session/test-session',
  }),
  retrieveSession: vi.fn().mockResolvedValue({
    id: 'session-id',
    url: 'https://checkout.stripe.com/session/test-session',
  }),
}
describe('RentListingUseCase', () => {
  let customerRepository: UserRepository
  let listingRepository: ListingRepository
  let useCase: RentListingUseCase
  let listing: Listing
  let customer: Customer

  beforeEach(async () => {
    customerRepository = new InMemoryUserRepository()
    listingRepository = new InMemoryListingRepository()

    useCase = new RentListingUseCase(
      stripeServiceMock,
      listingRepository,
      customerRepository,
    )

    customer = Customer.create(
      {
        email: 'test@email.com',
        passwordHash: 'hash1111111111111111111111111111111',
        createdAt: new Date(),
      },
      new UniqueEntityID('user-1'),
    )
    await customerRepository.createCustomer(customer)

    listing = Listing.create(
      {
        title: 'Test Listing',
        description: 'desc',
        loginMethod: 'email',
        price: 10,
        userId: new UniqueEntityID('user-1'),
        userIsAdmin: false,
        rentalDurationMonths: 2,
        createdAt: new Date(),
      },
      new UniqueEntityID('listing-1'),
    )
    await listingRepository.create(listing)
  })

  it('should throw an error if the customer is not found', async () => {
    customerRepository = new InMemoryUserRepository()
    useCase = new RentListingUseCase(
      stripeServiceMock,
      listingRepository,
      customerRepository,
    )

    await expect(
      useCase.execute({
        userId: new UniqueEntityID('user-1'),
        listingId: new UniqueEntityID('listing-1'),
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })

  it('should throw an error if the listing is not found', async () => {
    listingRepository = new InMemoryListingRepository()
    useCase = new RentListingUseCase(
      stripeServiceMock,
      listingRepository,
      customerRepository,
    )

    await expect(
      useCase.execute({
        userId: new UniqueEntityID('user-1'),
        listingId: new UniqueEntityID('listing-1'),
      }),
    ).rejects.toBeInstanceOf(ResourceNotFoundError)
  })

  it('should create a rental and return a checkout URL', async () => {
    const result = await useCase.execute({
      userId: new UniqueEntityID('user-1'),
      listingId: new UniqueEntityID('listing-1'),
    })
    expect(stripeServiceMock.createCheckoutSession).toHaveBeenCalled()
    expect(result).toHaveProperty(
      'checkoutUrl',
      'https://checkout.stripe.com/session/test-session',
    )
  })
})
