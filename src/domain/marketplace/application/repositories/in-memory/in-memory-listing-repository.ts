import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { AdStatus, Listing } from '../../../enterprise/entities/listing'
import { ListingRepository } from '../listing-repository'
export class InMemoryListingRepository implements ListingRepository {
  public items: Listing[] = []

  async fetchPedingApprovalListings(options?: {
    page?: number
    perPage?: number
  }): Promise<Listing[]> {
    const page = options?.page ?? 1
    const perPage = options?.perPage ?? 20
    const filtered = this.items.filter(
      (item) => item.status === AdStatus.awaiting,
    )
    const start = (page - 1) * perPage
    return filtered.slice(start, start + perPage)
  }

  async fetchApprovedListings(options?: {
    page?: number
    perPage?: number
  }): Promise<Listing[]> {
    const page = options?.page ?? 1
    const perPage = options?.perPage ?? 20
    const filtered = this.items.filter(
      (item) => item.status === AdStatus.approved,
    )
    const start = (page - 1) * perPage
    return filtered.slice(start, start + perPage)
  }

  async findById(id: UniqueEntityID): Promise<Listing | null> {
    const listing = this.items.find((item) => item.id.equals(id))
    if (!listing) {
      return null
    }
    return listing
  }

  async delete(id: UniqueEntityID): Promise<void> {
    this.items = this.items.filter((item) => !item.id.equals(id))
  }

  async create(listing: Listing): Promise<Listing> {
    this.items.push(listing)
    return listing
  }

  async edit(listing: Listing): Promise<Listing> {
    const index = this.items.findIndex((item) => item.id.equals(listing.id))
    if (index === -1) {
      this.items.push(listing)
    } else {
      this.items[index] = listing
    }
    return listing
  }
}
