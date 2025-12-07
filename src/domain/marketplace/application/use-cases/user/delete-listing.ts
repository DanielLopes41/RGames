import { ListingRepository } from '../../repositories/listing-repository'
import { NotAllowedError } from '../errors/not-allowed-error'
import { UserRepository } from '../../repositories/user-repository'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'

export class DeleteListingUseCase {
  constructor(
    private listingRepository: ListingRepository,
    private userRepository: UserRepository,
  ) {}

  async execute(
    listingId: UniqueEntityID,
    userId: UniqueEntityID,
  ): Promise<void | NotAllowedError> {
    const listing = await this.listingRepository.findById(listingId)

    if (!listing) {
      throw new NotAllowedError()
    }

    const userIsAdmin = await this.userRepository.isAdmin(userId)

    if (!listing.userId.equals(userId) && !userIsAdmin) {
      return new NotAllowedError()
    }

    await this.listingRepository.delete(listingId)
  }
}
