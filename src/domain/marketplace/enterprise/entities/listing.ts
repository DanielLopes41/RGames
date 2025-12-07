import { Optional } from '../../../../core/entities/types/optional'
import { UniqueEntityID } from '../../../../core/entities/unique-entity-id'
import { Slug } from './value-objects/slug'
import { AggregateRoot } from '../../../../core/entities/aggregate-root'
import { ListingAttachmentList } from './listing-attachment-list'
export enum AdStatus {
  awaiting = 'awaiting',
  approved = 'approved',
  refused = 'refused',
}
interface ListingProps {
  title: string
  description: string
  loginMethod: string
  price: number
  userId: UniqueEntityID
  userIsAdmin: boolean
  attachments: ListingAttachmentList
  rentalDurationMonths: number | null // use 999*12 to "permanent"
  createdAt: Date
  status: 'approved' | 'awaiting' | 'refused'
  updatedAt?: Date
}
export class Listing extends AggregateRoot<ListingProps> {
  private touch() {
    this.props.updatedAt = new Date()
  }

  get status() {
    return this.props.status
  }

  set status(status) {
    this.props.status = status
  }

  get title() {
    return this.props.title
  }

  set title(title: string) {
    this.props.title = title
    this.touch()
  }

  get description() {
    return this.props.description
  }

  set description(description: string) {
    this.props.description = description
    this.touch()
  }

  get attachments() {
    return this.props.attachments
  }

  set attachments(attachments: ListingAttachmentList) {
    this.props.attachments = attachments
    this.touch()
  }

  get loginMethod() {
    return this.props.loginMethod
  }

  set loginMethod(loginMethod: string) {
    this.props.loginMethod = loginMethod
    this.touch()
  }

  get price() {
    return this.props.price
  }

  set price(price: number) {
    this.props.price = price
    this.touch()
  }

  get userId() {
    return this.props.userId
  }

  get rentalDurationMonths(): number | null {
    return this.props.rentalDurationMonths
  }

  set rentalDurationMonths(rentalDurationMonths: number) {
    this.props.rentalDurationMonths = rentalDurationMonths
    this.touch()
  }

  get slug() {
    return Slug.createFromText(this.title).value
  }

  get createdAt() {
    return this.props.createdAt
  }

  get userIsAdmin() {
    return this.props.userIsAdmin
  }

  get updatedAt() {
    return this.props.updatedAt
  }

  static create(
    props: Optional<ListingProps, 'createdAt' | 'status' | 'attachments'>,
    id?: UniqueEntityID,
  ) {
    const listing = new Listing(
      {
        ...props,
        status:
          props.status ??
          (props.userIsAdmin ? AdStatus.approved : AdStatus.awaiting),
        createdAt: props.createdAt ?? new Date(),
        attachments: props.attachments ?? new ListingAttachmentList(),
      },
      id,
    )
    return listing
  }
}
