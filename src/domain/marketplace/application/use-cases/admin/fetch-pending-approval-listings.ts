import { ListingRepository } from '../../repositories/listing-repository'

export class FetchPendingApprovalListingsUseCase {
  constructor(private listingRepository: ListingRepository) {}

  async execute(options?: { page?: number; perPage?: number }) {
    const listings =
      await this.listingRepository.fetchPedingApprovalListings(options)
    const sortedListings = listings.sort((a, b) => {
      return b.createdAt.getTime() - a.createdAt.getTime()
    })
    return sortedListings
  }
}
