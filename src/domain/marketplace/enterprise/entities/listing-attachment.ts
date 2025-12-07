import { Optional } from '@/core/entities/types/optional'
import { Entity } from '../../../../core/entities/entity'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { URL } from 'url'

interface ListingAttachmentProps {
  url: string
  listingId?: UniqueEntityID
  userId: UniqueEntityID
}

export class ListingAttachment extends Entity<ListingAttachmentProps> {
  private constructor(
    props: Optional<ListingAttachmentProps, 'listingId'>,
    id?: UniqueEntityID,
  ) {
    super(props, id)
  }

  get url() {
    return this.props.url
  }

  get userId() {
    return this.props.userId
  }

  get listingId() {
    return this.props.listingId || null
  }

  setListingId(listingId: UniqueEntityID) {
    if (this.props.listingId) {
      throw new Error('Listing ID already set for this attachment.')
    }
    this.props.listingId = listingId
  }

  static create(props: ListingAttachmentProps, id?: UniqueEntityID) {
    if (!ListingAttachment.isValidUrl(props.url)) {
      throw new Error('Invalid URL format.')
    }

    const attachment = new ListingAttachment(
      props as ListingAttachmentProps,
      id,
    )
    return attachment
  }

  private static isValidUrl(url: string): boolean {
    try {
      // eslint-disable-next-line no-new
      new URL(url)
      return true
    } catch {
      return false
    }
  }
}
