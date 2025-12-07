import { ListingAttachmentRepository } from '../../repositories/listing-attachment-repository'
import { UserRepository } from '../../repositories/user-repository'
import { NotAllowedError } from '../errors/not-allowed-error'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { ResourceNotFoundError } from '../errors/resource-not-found-error'

export class DeleteListingAttachmentUseCase {
  constructor(
    private listingAttachmentRepository: ListingAttachmentRepository,
    private userRepository: UserRepository,
  ) {}

  async execute(
    listingAttachmentId: UniqueEntityID,
    userId: UniqueEntityID,
  ): Promise<void | ResourceNotFoundError | NotAllowedError> {
    const listingAtt = await this.listingAttachmentRepository.findManyByIds([
      listingAttachmentId,
    ])
    if (!listingAtt[0]) {
      return new ResourceNotFoundError()
    }
    const userIsAdmin = await this.userRepository.isAdmin(userId)
    if (listingAtt[0].userId !== userId && !userIsAdmin) {
      throw new NotAllowedError()
    }

    await this.listingAttachmentRepository.delete(listingAttachmentId)
  }
}
