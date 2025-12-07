import { UserRepository } from '../../repositories/user-repository'
import { ListingAttachmentRepository } from '../../repositories/listing-attachment-repository'
import { ResourceNotFoundError } from '../errors/resource-not-found-error'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { ListingAttachment } from '@/domain/marketplace/enterprise/entities/listing-attachment'

export interface CreateListingAttachmentUseCaseProps {
  userId: UniqueEntityID
  url: string
}

export class CreateListingAttachmentUseCase {
  constructor(
    private listingattachmentRepository: ListingAttachmentRepository,
    private userRepository: UserRepository,
  ) {}

  async execute({ userId, url }: CreateListingAttachmentUseCaseProps) {
    const user = await this.userRepository.findById(userId)
    if (!user) {
      return new ResourceNotFoundError('User not found.')
    }

    const listingAttachment = ListingAttachment.create({ url, userId })

    await this.listingattachmentRepository.create(listingAttachment)

    return listingAttachment
  }
}
