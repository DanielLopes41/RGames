import { PrismaListingRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-listing-repository'
import { PrismaUserRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-user-repository'
import { PrismaListingAttachmentRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-listing-attachment-repository'
import { EditListingUseCase } from '@/domain/marketplace/application/use-cases/user/edit-listing'

export function makeEditListingUseCase() {
  const listingRepository = new PrismaListingRepository()
  const userRepository = new PrismaUserRepository()
  const listingAttachmentRepository = new PrismaListingAttachmentRepository()
  const useCase = new EditListingUseCase(
    listingRepository,
    listingAttachmentRepository,
    userRepository,
  )
  return useCase
}
