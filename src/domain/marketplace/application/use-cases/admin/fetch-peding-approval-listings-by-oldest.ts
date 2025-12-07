import { ListingRepository } from '../../repositories/listing-repository'

export class FetchPendingApprovalListingsByOldestUseCase {
  constructor(private listingRepository: ListingRepository) {}

  async execute(options?: { page?: number; perPage?: number }) {
    const listings =
      await this.listingRepository.fetchPedingApprovalListings(options)
    const sortedListings = listings.sort((a, b) => {
      return a.createdAt.getTime() - b.createdAt.getTime()
    })
    return sortedListings
  }
}
