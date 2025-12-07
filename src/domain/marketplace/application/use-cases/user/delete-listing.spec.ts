import { expect, test } from 'vitest'
import { Listing } from '../../../enterprise/entities/listing'
import { InMemoryListingRepository } from '../../repositories/in-memory/in-memory-listing-repository'
import { DeleteListingUseCase } from './delete-listing'
import { ListingAttachment } from '../../../enterprise/entities/listing-attachment'
import { ListingAttachmentList } from '../../../enterprise/entities/listing-attachment-list'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { CreateCustomerUseCase } from '../costumer/create-customer'
import { NotAllowedError } from '../errors/not-allowed-error'
import { UniqueEntityID } from '../../../../../core/entities/unique-entity-id'

test('should delete a listing from repository', async () => {
  const listingRepository = new InMemoryListingRepository()
  const userRepository = new InMemoryUserRepository()
  const sut = new DeleteListingUseCase(listingRepository, userRepository)
  const customer = await new CreateCustomerUseCase(userRepository).execute({
    email: 'testExample@email.com',
    password: 'testpass123412',
  })
  const listing = Listing.create({
    description: 'Test description',
    price: 19,
    rentalDurationMonths: 6,
    title: 'Test Listing',
    userIsAdmin: await userRepository.isAdmin(customer.id),
    userId: customer.id,
    loginMethod: 'email',
    attachments: new ListingAttachmentList(),
  })
  const listingAttachments = ['1', '2'].map((id) => {
    return ListingAttachment.create(
      {
        listingId: listing.id,
        url: `https://example.com/${id}.jpg`,
        userId: customer.id,
      },
      new UniqueEntityID(id),
    )
  })
  listing.attachments = new ListingAttachmentList(listingAttachments)
  listingRepository.items.push(listing)

  expect(listingRepository.items.length).toEqual(1)

  await sut.execute(listing.id, customer.id)

  expect(listingRepository.items.length).toEqual(0)
  await expect(
    sut.execute(listing.id, new UniqueEntityID('usuario-nao-autorizado')),
  ).rejects.toBeInstanceOf(NotAllowedError)
})
