import { PrismaListingRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-listing-repository'
import { PrismaUserRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-user-repository'
import { DeleteListingUseCase } from '@/domain/marketplace/application/use-cases/user/delete-listing'

export function makeDeleteListingUseCase() {
  const listingRepository = new PrismaListingRepository()
  const userRepository = new PrismaUserRepository()
  return new DeleteListingUseCase(listingRepository, userRepository)
}
