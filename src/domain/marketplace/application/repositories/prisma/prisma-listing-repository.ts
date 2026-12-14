import { prisma } from '@/infra/prisma/prisma'
import { ListingRepository } from '../listing-repository'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import {
  AdStatus,
  Listing,
} from '@/domain/marketplace/enterprise/entities/listing'

export class PrismaListingRepository implements ListingRepository {
  async fetchPedingApprovalListings(): Promise<Listing[] | []> {
    const listings = await prisma.listing.findMany({
      where: {
        status: AdStatus.awaiting,
      },
    })

    return listings.map((listing) =>
      Listing.create(
        {
          title: listing.title,
          description: listing.description,
          loginMethod: listing.loginMethod,
          price: Number(listing.price),
          userIsAdmin: listing.userIsAdmin,
          status: listing.status as AdStatus,
          userId: new UniqueEntityID(listing.userId),
          rentalDurationMonths: listing.rentalDurationMonths,
        },
        new UniqueEntityID(listing.id),
      ),
    )
  }

  async fetchApprovedListings(): Promise<Listing[] | []> {
    const listings = await prisma.listing.findMany({
      where: {
        status: AdStatus.approved,
      },
    })

    return listings.map((listing) =>
      Listing.create(
        {
          title: listing.title,
          description: listing.description,
          loginMethod: listing.loginMethod,
          price: Number(listing.price),
          userIsAdmin: listing.userIsAdmin,
          status: listing.status as AdStatus,
          userId: new UniqueEntityID(listing.userId),
          rentalDurationMonths: listing.rentalDurationMonths,
        },
        new UniqueEntityID(listing.id),
      ),
    )
  }

  async findById(id: UniqueEntityID): Promise<Listing | null> {
    const listing = await prisma.listing.findUnique({
      where: { id: id.toString() },
    })
    if (!listing) return null

    return Listing.create(
      {
        title: listing.title,
        description: listing.description,
        loginMethod: listing.loginMethod,
        price: Number(listing.price),
        userIsAdmin: listing.userIsAdmin,
        status: listing.status as AdStatus,
        userId: new UniqueEntityID(listing.userId),
        rentalDurationMonths: listing.rentalDurationMonths,
      },
      new UniqueEntityID(listing.id),
    )
  }

  async edit(listing: Listing) {
    await prisma.listing.update({
      where: {
        id: listing.id.toString(),
      },
      data: {
        title: listing.title,
        description: listing.description,
        loginMethod: listing.loginMethod,
        price: Number(listing.price),
        userIsAdmin: listing.userIsAdmin,
        status: listing.status as AdStatus,
        rentalDurationMonths: listing.rentalDurationMonths,
        updatedAt: new Date(),

        // attachments: { ... }
      },
    })

    return Listing.create(
      {
        title: listing.title,
        description: listing.description,
        loginMethod: listing.loginMethod,
        price: Number(listing.price),
        userIsAdmin: listing.userIsAdmin,
        status: listing.status as AdStatus,
        userId: listing.userId,
        rentalDurationMonths: listing.rentalDurationMonths,
      },
      listing.id,
    )
  }

  async delete(id: UniqueEntityID) {
    await prisma.listing.delete({
      where: { id: id.toString() },
    })
  }

  async create(listing: Listing) {
    const attachment = await prisma.listing.create({
      data: {
        id: listing.id.toString(),
        title: listing.title,
        description: listing.description,
        loginMethod: listing.loginMethod,
        price: Number(listing.price),
        userIsAdmin: Boolean(listing.userIsAdmin),
        status: listing.status,
        rentalDurationMonths: listing.rentalDurationMonths,
        userId: listing.userId?.toString?.() ?? String(listing.userId),
      },
    })

    return Listing.create(
      {
        title: attachment.title,
        description: attachment.description,
        loginMethod: attachment.loginMethod,
        price: Number(attachment.price),
        userIsAdmin: Boolean(attachment.userIsAdmin),
        status: attachment.status as AdStatus,
        userId: new UniqueEntityID(attachment.userId),
        rentalDurationMonths: attachment.rentalDurationMonths,
      },
      new UniqueEntityID(attachment.id),
    )
  }
}
