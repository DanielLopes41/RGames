import { WatchedList } from '@/core/entities/watched-list'
import { ListingAttachment } from './listing-attachment'

export class ListingAttachmentList extends WatchedList<ListingAttachment> {
  compareItems(a: ListingAttachment, b: ListingAttachment): boolean {
    return a.id.equals(b.id)
  }

  add(attachment: ListingAttachment) {
    if (this.getItems().length >= 5) {
      throw new Error('You can only add up to 5 photos per listing.')
    }
    this.addItem(attachment)
  }

  get items(): ListingAttachment[] {
    return this.getItems()
  }
}
