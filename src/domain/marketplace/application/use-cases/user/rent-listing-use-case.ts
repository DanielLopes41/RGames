import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { ListingRepository } from '../../repositories/listing-repository'
import { UserRepository } from '../../repositories/user-repository'
import { ResourceNotFoundError } from '../errors/resource-not-found-error'
import { StripeService } from '@/infra/stripe/stripe-service'

export interface RentListingUseCaseProps {
  userId: UniqueEntityID
  listingId: UniqueEntityID
}
export class RentListingUseCase {
  constructor(
    private stripeService: StripeService,
    private listingRepository: ListingRepository,
    private userRepository: UserRepository,
  ) {}

  async execute({ userId, listingId }: RentListingUseCaseProps) {
    const user = await this.userRepository.findById(userId)
    if (!user) {
      throw new ResourceNotFoundError('User not found')
    }
    const listing = await this.listingRepository.findById(listingId)
    if (!listing) {
      throw new ResourceNotFoundError('listing not found')
    }

    const successUrl =
      process.env.STRIPE_SUCCESS_URL ?? 'http://localhost:3000/success'
    const cancelUrl =
      process.env.STRIPE_CANCEL_URL ?? 'http://localhost:3000/cancel'

    const session = await this.stripeService.createCheckoutSession({
      payment_method_types: ['card', 'pix'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'brl',
            product_data: { name: listing.title },
            unit_amount: Math.round(listing.price * 100),
          },
          quantity: 1,
        },
      ],
      metadata: {
        listing_id: listing.id.toString(),
        user_id: user.id.toString(),
      },
      success_url: successUrl,
      cancel_url: cancelUrl,
    })
    return {
      checkoutUrl: session.url,
    }
  }
}
