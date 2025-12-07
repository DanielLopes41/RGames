import { PrismaListingAttachmentRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-listing-attachment-repository'
import { PrismaListingRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-listing-repository'
import { PrismaUserRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-user-repository'
import { CreateListingUseCase } from '@/domain/marketplace/application/use-cases/user/create-listing'

export function makeCreateListingUseCase() {
  const listingRepository = new PrismaListingRepository()
  const userRepository = new PrismaUserRepository()
  const listingAttachmentRepository = new PrismaListingAttachmentRepository()
  const useCase = new CreateListingUseCase(
    listingRepository,
    userRepository,
    listingAttachmentRepository,
  )
  return useCase
}
