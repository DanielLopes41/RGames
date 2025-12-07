import { PrismaListingRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-listing-repository'
import { PrismaUserRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-user-repository'
import { RentListingUseCase } from '@/domain/marketplace/application/use-cases/user/rent-listing-use-case'
import { StripeService } from '@/infra/stripe/stripe-service'

export function makeRentListingUseCase() {
  const listingRepository = new PrismaListingRepository()
  const userRepository = new PrismaUserRepository()
  const stripeService = new StripeService()
  return new RentListingUseCase(
    stripeService,
    listingRepository,
    userRepository,
  )
}
