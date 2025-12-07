import { PrismaRentRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-rent-repository'
import { FetchActiveRentsUseCase } from '@/domain/marketplace/application/use-cases/user/fetch-active-rents-use-case'

export function makeFetchActiveRentsUseCase() {
  const rentRepository = new PrismaRentRepository()
  return new FetchActiveRentsUseCase(rentRepository)
}
