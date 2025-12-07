import { UniqueEntityID } from '../../../../../core/entities/unique-entity-id'
import { Listing } from '../../../enterprise/entities/listing'
import { ListingAttachmentList } from '../../../enterprise/entities/listing-attachment-list'
import { ListingAttachmentRepository } from '../../repositories/listing-attachment-repository'
import { ListingRepository } from '../../repositories/listing-repository'
import { UserRepository } from '../../repositories/user-repository'

export interface CreateListingUseCaseProps {
  userId: UniqueEntityID
  title: string
  rentalDurationMonths: number
  price: number
  description: string
  loginMethod: string
  attachmentsIds: string[]
}
export class CreateListingUseCase {
  constructor(
    private listingRepository: ListingRepository,
    private userRepository: UserRepository,
    private listingAttachmentRepository: ListingAttachmentRepository,
  ) {}

  async execute({
    description,
    price,
    rentalDurationMonths,
    title,
    userId,
    loginMethod,
    attachmentsIds,
  }: CreateListingUseCaseProps) {
    const userIsAdmin = await this.userRepository.isAdmin(userId)

    const listing = Listing.create({
      title,
      description,
      loginMethod,
      price,
      rentalDurationMonths,
      userId,
      userIsAdmin,
      attachments: new ListingAttachmentList(),
    })
    const attachmentEntityIds = attachmentsIds.map((id) => {
      return new UniqueEntityID(id)
    })
    const listingAttachments =
      await this.listingAttachmentRepository.findManyByIds(attachmentEntityIds)

    for (const attachment of listingAttachments) {
      attachment.setListingId(listing.id)
      await this.listingAttachmentRepository.update(attachment)
    }
    listing.attachments = new ListingAttachmentList(listingAttachments)

    await this.listingRepository.create(listing)

    return listing
  }
}
