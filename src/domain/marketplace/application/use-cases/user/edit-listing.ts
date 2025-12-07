import { UniqueEntityID } from '../../../../../core/entities/unique-entity-id'
import { ListingRepository } from '../../repositories/listing-repository'
import { NotAllowedError } from '../errors/not-allowed-error'
import { ResourceNotFoundError } from '../errors/resource-not-found-error'
import { ListingAttachmentList } from '../../../enterprise/entities/listing-attachment-list'
import { UserRepository } from '../../repositories/user-repository'
import { ListingAttachmentRepository } from '../../repositories/listing-attachment-repository'

export interface EditListingUseCaseProps {
  listingId: UniqueEntityID
  userId: UniqueEntityID
  title: string
  rentalDurationMonths: number
  price: number
  description: string
  loginMethod: string
  attachmentsIds: string[]
}

export class EditListingUseCase {
  constructor(
    private listingRepository: ListingRepository,
    private listingAttachmentRepository: ListingAttachmentRepository,
    private userRepository: UserRepository,
  ) {}

  async execute({
    listingId,
    attachmentsIds,
    description,
    loginMethod,
    price,
    rentalDurationMonths,
    title,
    userId,
  }: EditListingUseCaseProps) {
    console.log('CHEGOU NO USE CASE')
    const listing = await this.listingRepository.findById(listingId)
    if (!listing) {
      return new ResourceNotFoundError()
    }

    const userIsAdmin = await this.userRepository.isAdmin(userId)
    if (!listing.userId.equals(userId) && !userIsAdmin) {
      return new NotAllowedError()
    }

    const currentAttachments =
      await this.listingAttachmentRepository.findManyByListingId(listingId)
    const listingAttachmentsList = new ListingAttachmentList(currentAttachments)

    const attachmentEntityIds = attachmentsIds.map(
      (id) => new UniqueEntityID(id),
    )
    const listingAttachments =
      await this.listingAttachmentRepository.findManyByIds(attachmentEntityIds)

    for (const attachment of listingAttachments) {
      attachment.setListingId(listing.id)
      await this.listingAttachmentRepository.update(attachment)
    }

    listingAttachmentsList.update(listingAttachments)

    listing.attachments = listingAttachmentsList
    listing.title = title
    listing.description = description
    listing.loginMethod = loginMethod
    listing.rentalDurationMonths = rentalDurationMonths
    listing.price = price
    if (!userIsAdmin) {
      listing.status = 'awaiting'
    }
    console.log('ID do controller:', listingId.toString())
    console.log('ID da entidade:', listing.id.toString())
    try {
      await this.listingRepository.edit(listing)
    } catch (e: unknown) {
      if (typeof e === 'object' && e !== null) {
        const err = e as { code?: string }
        if (err.code === 'P2025') {
          throw new ResourceNotFoundError()
        }
      }
      throw e
    }

    return listing
  }
}
