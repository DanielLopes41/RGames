import { UniqueEntityID } from '../../../../core/entities/unique-entity-id'
import { AggregateRoot } from '../../../../core/entities/aggregate-root'
import { addDays, format } from 'date-fns'

interface RentProps {
  userId: UniqueEntityID
  listingId: UniqueEntityID
  rentedAt?: Date
  expiresAt: Date
  status: 'ACTIVE' | 'EXPIRED'
  rentedDays: number // use 999*365 to "permanent"
}
type CreateRentProps = Omit<RentProps, 'status' | 'expiresAt'>

export class Rent extends AggregateRoot<RentProps> {
  get status() {
    return this.props.status
  }

  expire() {
    this.props.status = 'EXPIRED'
  }

  get userId() {
    return this.props.userId
  }

  get listingId() {
    return this.props.listingId
  }

  get rentedAt() {
    return this.props.rentedAt
  }

  get expiresAt() {
    return this.props.expiresAt
  }

  get rentedDays() {
    return this.props.rentedDays
  }

  get isPermanent() {
    return (
      this.props.expiresAt.getFullYear() >= new Date().getFullYear() + 999 - 1
    )
  }

  get formattedExpirationDate() {
    return this.isPermanent
      ? 'permanent'
      : format(this.props.expiresAt, 'dd/MM/yyyy')
  }

  static create(props: CreateRentProps, id?: UniqueEntityID) {
    const rentedAt = props.rentedAt ? props.rentedAt : new Date()
    const expiresAt = addDays(rentedAt, props.rentedDays)
    const rent = new Rent(
      {
        ...props,
        rentedAt,
        expiresAt,
        status: 'ACTIVE',
      },
      id,
    )
    return rent
  }
}
