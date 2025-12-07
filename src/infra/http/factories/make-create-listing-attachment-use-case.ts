import { PrismaListingAttachmentRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-listing-attachment-repository'
import { PrismaUserRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-user-repository'
import { CreateListingAttachmentUseCase } from '@/domain/marketplace/application/use-cases/user/create-listing-attachment'

export function makeCreateListingAttachmentUseCase() {
  const listingAttachmentRepository = new PrismaListingAttachmentRepository()
  const userRepository = new PrismaUserRepository()
  return new CreateListingAttachmentUseCase(
    listingAttachmentRepository,
    userRepository,
  )
}
