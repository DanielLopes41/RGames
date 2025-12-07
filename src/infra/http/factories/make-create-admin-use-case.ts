import { PrismaUserRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-user-repository'
import { CreateAdminUseCase } from '@/domain/marketplace/application/use-cases/admin/create-admin'

export function makeCreateAdminUseCase() {
  const userRepository = new PrismaUserRepository()
  const useCase = new CreateAdminUseCase(userRepository)
  return useCase
}
