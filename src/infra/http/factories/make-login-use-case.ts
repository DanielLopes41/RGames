import { PrismaUserRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-user-repository'
import { LoginUseCase } from '@/domain/marketplace/application/use-cases/user/login'

export function makeLoginUseCase() {
  const userRepository = new PrismaUserRepository()
  const useCase = new LoginUseCase(userRepository)
  return useCase
}
