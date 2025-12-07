import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { Listing } from '../../enterprise/entities/listing'

export interface ListingRepository {
  create(listing: Listing): Promise<Listing>
  edit(listing: Listing): Promise<Listing>
  delete(id: UniqueEntityID): Promise<void>
  findById(id: UniqueEntityID): Promise<Listing | null>
  fetchApprovedListings(options?: {
    page?: number
    perPage?: number
  }): Promise<Listing[]>
  fetchPedingApprovalListings(options?: {
    page?: number
    perPage?: number
  }): Promise<Listing[]>
}
