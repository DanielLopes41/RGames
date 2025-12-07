import { PrismaListingRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-listing-repository'
import { FetchPendingApprovalListingsByOldestUseCase } from '@/domain/marketplace/application/use-cases/admin/fetch-peding-approval-listings-by-oldest'

export function makeFetchPendingListingsByOldestUseCase() {
  const listingRepository = new PrismaListingRepository()
  return new FetchPendingApprovalListingsByOldestUseCase(listingRepository)
}
