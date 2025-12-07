import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { ResourceNotFoundError } from '@/domain/marketplace/application/use-cases/errors/resource-not-found-error'
import { Listing } from '@/domain/marketplace/enterprise/entities/listing'
import { Rent } from '@/domain/marketplace/enterprise/entities/rent'
import Stripe from 'stripe'

interface HandleStripeWebhookDeps {
  listingRepository: { findById: (id: UniqueEntityID) => Promise<Listing> }
  rentRepository: { create: (rent: Rent) => Promise<void> }
}

export async function handleStripeWebhook(
  stripeEvent: Stripe.Event,
  deps: HandleStripeWebhookDeps,
) {
  if (stripeEvent.type === 'checkout.session.completed') {
    const session = stripeEvent.data.object as Stripe.Checkout.Session

    const listingId = new UniqueEntityID(session.metadata?.listing_id)
    const userId = new UniqueEntityID(session.metadata?.user_id)

    const listing = await deps.listingRepository.findById(listingId)
    if (!listing) throw new ResourceNotFoundError('Listing not found')

    const rent = Rent.create({
      userId,
      listingId,
      rentedDays: listing.rentalDurationMonths ?? 0,
    })

    await deps.rentRepository.create(rent)
  }
}
