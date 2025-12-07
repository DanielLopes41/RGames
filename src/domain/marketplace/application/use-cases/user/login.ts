import { UserRepository } from '../../repositories/user-repository'
import { CreateUserProps } from '../admin/create-admin'
import bcrypt from 'bcrypt'
import { InvalidCredentialsError } from '../errors/invalid-credentials-error'

export class LoginUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute({ email, password }: CreateUserProps) {
    const user = await this.userRepository.findByEmail(email)
    if (!user || !user.passwordHash) {
      throw new InvalidCredentialsError()
    }
    const isCorrectPassword = await bcrypt.compare(password, user.passwordHash)
    if (user.email !== email || !isCorrectPassword) {
      throw new InvalidCredentialsError()
    }
    return { user }
  }
}
