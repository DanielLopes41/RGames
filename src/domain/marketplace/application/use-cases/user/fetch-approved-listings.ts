import { ListingRepository } from '../../repositories/listing-repository'

export class FetchApprovedListingsUseCase {
  constructor(private ListingRepository: ListingRepository) {}

  async execute(options?: { page?: number; perPage?: number }) {
    const listings = await this.ListingRepository.fetchApprovedListings(options)
    return listings
  }
}
