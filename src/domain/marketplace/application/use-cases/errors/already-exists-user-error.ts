import { UseCaseError } from '@/core/errors/use-case-error'

export class AlreadyExistsUserError extends Error implements UseCaseError {
  constructor() {
    super('A user with this email already exists. Please sign in.')
  }
}
