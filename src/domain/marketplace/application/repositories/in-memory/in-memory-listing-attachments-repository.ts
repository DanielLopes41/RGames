import { ListingAttachment } from '@/domain/marketplace/enterprise/entities/listing-attachment'
import { ListingAttachmentRepository } from '../listing-attachment-repository'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
export class InMemoryListingAttachmentRepository
implements ListingAttachmentRepository
{
  public items: ListingAttachment[] = []

  async delete(attachmentId: UniqueEntityID): Promise<void> {
    const [attachment] = await this.findManyByIds([attachmentId])
    if (!attachment) return
    this.items = this.items.filter((item) => !item.id.equals(attachmentId))
  }

  async findManyByIds(ids: UniqueEntityID[]): Promise<ListingAttachment[]> {
    return this.items.filter((item) => ids.some((id) => item.id.equals(id)))
  }

  async create(listingAttachment: ListingAttachment) {
    this.items.push(listingAttachment)
    return listingAttachment
  }

  async update(listingAttachment: ListingAttachment): Promise<void> {
    const index = this.items.findIndex((item) =>
      item.id.equals(listingAttachment.id),
    )
    if (index !== -1) {
      this.items[index] = listingAttachment
    }
  }

  async findManyByListingId(listingId: UniqueEntityID) {
    const attachments = await this.items.filter((item) =>
      item.id.equals(listingId),
    )
    return attachments
  }
}
