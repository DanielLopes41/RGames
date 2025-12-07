import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { ListingAttachment } from '../../enterprise/entities/listing-attachment'

export interface ListingAttachmentRepository {
  findManyByListingId(id: UniqueEntityID): Promise<ListingAttachment[]>
  findManyByIds(ids: UniqueEntityID[]): Promise<ListingAttachment[]>
  create(listingAttachment: ListingAttachment): Promise<ListingAttachment>
  update(listingAttachment: ListingAttachment): Promise<void>
  delete(attachmentId: UniqueEntityID): Promise<void>
}
