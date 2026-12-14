import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { ResourceNotFoundError } from '@/domain/marketplace/application/use-cases/errors/resource-not-found-error'
import { Listing } from '@/domain/marketplace/enterprise/entities/listing'
import { Rent } from '@/domain/marketplace/enterprise/entities/rent'
import Stripe from 'stripe'

interface HandleStripeWebhookDeps {
  listingRepository: {
    findById: (id: UniqueEntityID) => Promise<Listing | null>
  }
  rentRepository: { create: (rent: Rent) => Promise<Rent | void> }
}

export async function handleStripeWebhook(
  stripeEvent: Stripe.Event,
  deps: HandleStripeWebhookDeps,
) {
  if (stripeEvent.type === 'checkout.session.completed') {
    const session = stripeEvent.data.object as Stripe.Checkout.Session
    const rawListingId = session.metadata?.listing_id
    const rawUserId = session.metadata?.user_id

    if (!rawListingId || !rawUserId) {
      throw new Error('Missing listing_id or user_id in Stripe session metadata')
    }

    const listingId = new UniqueEntityID(rawListingId)
    const userId = new UniqueEntityID(rawUserId)

    const listing = await deps.listingRepository.findById(listingId)
    if (!listing) throw new ResourceNotFoundError('Listing not found')

    const rentedDays = (listing.rentalDurationMonths ?? 1) * 30

    const rent = Rent.create({
      userId,
      listingId,
      rentedDays,
    })

    await deps.rentRepository.create(rent)
  }
}
