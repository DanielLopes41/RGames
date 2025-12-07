import { Optional } from '../../../../core/entities/types/optional'
import { UniqueEntityID } from '../../../../core/entities/unique-entity-id'
import { BaseProps, BaseUser } from './@BaseUser'
export class Customer extends BaseUser {
  static create(props: Optional<BaseProps, 'createdAt'>, id?: UniqueEntityID) {
    return new Customer(
      { ...props, createdAt: new Date(), role: 'customer' },
      id,
    )
  }
}
