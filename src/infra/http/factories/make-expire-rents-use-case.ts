import { PrismaRentRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-rent-repository'
import { ExpireRentsUseCase } from '@/domain/marketplace/application/use-cases/user/expire-rents-use-case'

export function makeExpireRentsUseCase() {
  const rentRepository = new PrismaRentRepository()
  return new ExpireRentsUseCase(rentRepository)
}
