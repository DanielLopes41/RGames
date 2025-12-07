import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { Entity } from '../../../../core/entities/entity'

export interface BaseProps {
  email: string
  passwordHash: string
  createdAt: Date
  updatedAt?: Date
}

export const globalSaltRounds = 8

export class BaseUser extends Entity<
  BaseProps & { role: 'admin' | 'customer' }
> {
  constructor(
    props: BaseProps & { role: 'admin' | 'customer' },
    id?: UniqueEntityID,
  ) {
    super(props, id)

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(props.email)) {
      throw new Error('Invalid Email.')
    }

    if (props.email.length > 255) {
      throw new Error('Email exceeds maximum length.')
    }

    if (!props.passwordHash || props.passwordHash.length < 20) {
      throw new Error('The provided password hash is invalid.')
    }
  }

  protected touch() {
    this.props.updatedAt = new Date()
  }

  get passwordHash() {
    return this.props.passwordHash
  }

  get email() {
    return this.props.email
  }

  get createdAt() {
    return this.props.createdAt
  }

  get role() {
    return this.props.role
  }

  get updatedAt() {
    return this.props.updatedAt
  }
}
