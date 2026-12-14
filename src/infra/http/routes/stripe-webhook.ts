import { FastifyInstance } from 'fastify'
import { stripe } from '@/infra/stripe/stripe-config'
import { handleStripeWebhook } from '@/infra/stripe/stripe-webhook'
import { PrismaListingRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-listing-repository'
import { PrismaRentRepository } from '@/domain/marketplace/application/repositories/prisma/prisma-rent-repository'

export async function stripeWebhookRoutes(app: FastifyInstance) {
  app.addContentTypeParser(
    'application/json',
    { parseAs: 'buffer' },
    (_request, body, done) => {
      done(null, body)
    },
  )

  app.post('/webhooks/stripe', async (request, reply) => {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
    if (!webhookSecret) {
      return reply
        .status(500)
        .send({ message: 'Stripe webhook secret is not configured' })
    }

    const signature = request.headers['stripe-signature']
    if (typeof signature !== 'string') {
      return reply.status(400).send({ message: 'Missing stripe-signature header' })
    }

    const rawBody = request.body
    if (!Buffer.isBuffer(rawBody)) {
      return reply.status(400).send({ message: 'Invalid raw webhook payload' })
    }

    try {
      const event = stripe.webhooks.constructEvent(
        rawBody,
        signature,
        webhookSecret,
      )

      const listingRepository = new PrismaListingRepository()
      const rentRepository = new PrismaRentRepository()

      await handleStripeWebhook(event, {
        listingRepository,
        rentRepository,
      })

      return reply.status(200).send({ received: true })
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Webhook verification failed'
      return reply.status(400).send({ message })
    }
  })
}
