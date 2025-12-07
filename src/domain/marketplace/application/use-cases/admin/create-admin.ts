import { Admin } from '@/domain/marketplace/enterprise/entities/admin'
import { UserRepository } from '../../repositories/user-repository'
import { hash } from 'bcrypt'
import { z } from 'zod'
import { globalSaltRounds } from '@/domain/marketplace/enterprise/entities/@BaseUser'

const createUserSchema = z.object({
  email: z.email('Invalid Email'),
  password: z.string().min(8, 'Passoword needs at least 8 characters'),
})
export interface CreateUserProps {
  email: string
  password: string
}
export class CreateAdminUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute({ email, password }: CreateUserProps) {
    const validatedData = createUserSchema.parse({ email, password })
    const passwordHash = await hash(validatedData.password, globalSaltRounds)
    const admin = await Admin.create({
      email: validatedData.email,
      passwordHash,
    })
    await this.userRepository.createAdmin(admin)
    return admin
  }
}
