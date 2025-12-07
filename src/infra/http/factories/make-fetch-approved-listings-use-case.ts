import { PrismaListingRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-listing-repository'
import { FetchApprovedListingsUseCase } from '@/domain/marketplace/application/use-cases/user/fetch-approved-listings'

export function makeFetchApprovedListingsUseCase() {
  const listingRepository = new PrismaListingRepository()
  return new FetchApprovedListingsUseCase(listingRepository)
}
