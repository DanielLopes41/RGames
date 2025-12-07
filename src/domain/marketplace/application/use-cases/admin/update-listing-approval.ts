import { ListingRepository } from '../../repositories/listing-repository'
import { NotAllowedError } from '../errors/not-allowed-error'
import { AdStatus } from '../../../enterprise/entities/listing'
import { UserRepository } from '../../repositories/user-repository'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
export interface UpdatelistingapprovalUseCaseProps {
  adminId: UniqueEntityID
  listingId: UniqueEntityID
  status: AdStatus
}
export class UpdatelistingapprovalUseCase {
  constructor(
    private ListingRepository: ListingRepository,
    private UserRepository: UserRepository,
  ) {}

  async execute({
    adminId,
    listingId,
    status,
  }: UpdatelistingapprovalUseCaseProps) {
    const isAdmin = await this.UserRepository.isAdmin(adminId)
    if (!isAdmin) {
      return new NotAllowedError()
    }
    const listing = await this.ListingRepository.findById(listingId)
    if (!listing) {
      return new NotAllowedError()
    }

    listing.status = status
    return listing
  }
}
