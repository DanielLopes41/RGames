import Stripe from 'stripe'
import { stripe } from './stripe-config'

export class StripeService {
  async createCheckoutSession(params: Stripe.Checkout.SessionCreateParams) {
    return stripe.checkout.sessions.create(params)
  }

  async retrieveSession(sessionId: string) {
    return stripe.checkout.sessions.retrieve(sessionId)
  }
}
