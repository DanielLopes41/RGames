import { expect, test } from 'vitest'
import { AdStatus, Listing } from '../../../enterprise/entities/listing'
import { ListingAttachmentList } from '../../../enterprise/entities/listing-attachment-list'
import { InMemoryListingAttachmentRepository } from '../../repositories/in-memory/in-memory-listing-attachments-repository'
import { EditListingUseCase } from './edit-listing'
import { InMemoryListingRepository } from '../../repositories/in-memory/in-memory-listing-repository'
import { ListingAttachment } from '../../../enterprise/entities/listing-attachment'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { CreateCustomerUseCase } from '../costumer/create-customer'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'

test('should be able to edit a listing from repository', async () => {
  const listingAttachmentRepository = new InMemoryListingAttachmentRepository()
  const listingRepository = new InMemoryListingRepository()
  const userRepository = new InMemoryUserRepository()
  const customer = await new CreateCustomerUseCase(userRepository).execute({
    email: 'testemail@example.com',
    password: 'teste1234214',
  })
  const sut = new EditListingUseCase(
    listingRepository,
    listingAttachmentRepository,
    userRepository,
  )

  const listing = Listing.create({
    description: 'Test description',
    price: 19,
    rentalDurationMonths: 6,
    title: 'Test Listing',
    userId: customer.id,
    userIsAdmin: false,
    loginMethod: 'email',
    status: AdStatus.awaiting,
    attachments: new ListingAttachmentList(),
  })

  const listing2 = Listing.create({
    description: 'Test description',
    price: 19,
    rentalDurationMonths: 6,
    title: 'Test Listing',
    userId: customer.id,
    userIsAdmin: false,
    loginMethod: 'email',
    status: AdStatus.awaiting,
    attachments: new ListingAttachmentList(),
  })

  listingRepository.items.push(listing)
  listingRepository.items.push(listing2)

  const listingAttachments = ['1', '2'].map((id) => {
    return ListingAttachment.create(
      {
        // do not set listingId here; edit use-case should attach them
        url: `https://example.com/${id}.jpg`,
        userId: customer.id,
      },
      new UniqueEntityID(id),
    )
  })
  // persist attachments '1' and '2' in the attachments repository so
  // the use-case can look them up by id
  for (const att of listingAttachments) {
    await listingAttachmentRepository.create(att)
  }
  listing.attachments = new ListingAttachmentList(listingAttachments)

  await listingAttachmentRepository.create(
    ListingAttachment.create(
      {
        // create unattached attachment; edit use-case will link it
        url: `https://example.com/3.jpg`,
        userId: customer.id,
      },
      new UniqueEntityID('3'),
    ),
  )

  expect(listingRepository.items.length).toEqual(2)

  await sut.execute({
    listingId: listing.id,
    attachmentsIds: ['1', '2', '3'],
    description: 'testing change',
    loginMethod: 'email and password',
    price: 19,
    rentalDurationMonths: 999 * 365, // permanent
    title: 'Test edit listing',
    userId: customer.id,
  })

  expect(listingRepository.items[0].slug).toEqual('test-edit-listing')

  expect(
    listingRepository.items[0].attachments
      .getItems()
      .map((a) => a.id.toString()),
  ).toEqual(['1', '2', '3'])
})
