import { PrismaUserRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-user-repository'
import { CreateCustomerUseCase } from '@/domain/marketplace/application/use-cases/costumer/create-customer'

export async function makeCreateCustomerUseCase() {
  const userRepository = new PrismaUserRepository()
  const useCase = new CreateCustomerUseCase(userRepository)
  return useCase
}
