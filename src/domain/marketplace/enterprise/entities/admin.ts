import { Optional } from '../../../../core/entities/types/optional'
import { UniqueEntityID } from '../../../../core/entities/unique-entity-id'
import { BaseProps, BaseUser } from './@BaseUser'

export class Admin extends BaseUser {
  static async create(
    props: Optional<BaseProps, 'createdAt'>,
    id?: UniqueEntityID,
  ) {
    const admin = new Admin(
      { ...props, createdAt: new Date(), role: 'admin' },
      id,
    )

    return admin
  }
}
