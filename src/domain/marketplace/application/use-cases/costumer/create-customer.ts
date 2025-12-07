import { globalSaltRounds } from '@/domain/marketplace/enterprise/entities/@BaseUser'
import { UserRepository } from '../../repositories/user-repository'
import { hash } from 'bcrypt'
import z from 'zod'
import { Customer } from '@/domain/marketplace/enterprise/entities/customer'
import { AlreadyExistsUserError } from '../errors/already-exists-user-error'

const createUserSchema = z.object({
  email: z.email('Invalid Email'),
  password: z.string().min(8, 'Password needs at least 8 characters'),
})
export interface CreateUserProps {
  email: string
  password: string
}
export class CreateCustomerUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute({ email, password }: CreateUserProps) {
    const validatedData = createUserSchema.parse({ email, password })
    const existsUserWithSameEmail = await this.userRepository.findByEmail(email)
    if (existsUserWithSameEmail) {
      throw new AlreadyExistsUserError()
    }
    const passwordHash = await hash(validatedData.password, globalSaltRounds)
    const customer = await Customer.create({
      email: validatedData.email,
      passwordHash,
    })
    await this.userRepository.createCustomer(customer)
    return customer
  }
}
