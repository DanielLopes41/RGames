import { RentRepository } from '../rent-repository'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { Rent } from '@/domain/marketplace/enterprise/entities/rent'
import { prisma } from '@/infra/prisma/prisma'

export class PrismaRentRepository implements RentRepository {
  async fetchActiveRentsByUserId(userId: UniqueEntityID): Promise<Rent[] | []> {
    const data = await prisma.rent.findMany({
      where: {
        userId: userId.toString(),
        status: 'ACTIVE',
      },
    })
    return data.map((item) =>
      Rent.create(
        {
          listingId: new UniqueEntityID(item.listingId),
          rentedDays: item.rentedDays,
          userId: new UniqueEntityID(item.userId),
          rentedAt: item.rentedAt,
        },
        new UniqueEntityID(item.id),
      ),
    )
  }

  async fetchAllRents(): Promise<Rent[] | []> {
    const data = await prisma.rent.findMany()
    const rents = data.map((item) => {
      return Rent.create(
        {
          listingId: new UniqueEntityID(item.listingId),
          rentedDays: item.rentedDays,
          userId: new UniqueEntityID(item.userId),
          rentedAt: item.rentedAt,
        },
        new UniqueEntityID(item.id),
      )
    })
    return rents
  }

  async update(Rent: Rent): Promise<void> {
    await prisma.rent.update({
      where: { id: Rent.id.toString() },
      data: {
        rentedDays: Rent.rentedDays,
        status: Rent.status,
        listingId: Rent.listingId.toString(),
        expiresAt: Rent.expiresAt,
        userId: Rent.userId.toString(),
        rentedAt: Rent.rentedAt,
      },
    })
  }

  async findById(id: UniqueEntityID): Promise<Rent | null> {
    const data = await prisma.rent.findUnique({
      where: { id: id.toString() },
    })
    if (!data) return null
    const rent = Rent.create(
      {
        listingId: new UniqueEntityID(data.listingId),
        rentedDays: data.rentedDays,
        userId: new UniqueEntityID(data.userId),
        rentedAt: data.rentedAt,
      },
      new UniqueEntityID(data.id),
    )
    return rent
  }

  async create(data: Rent): Promise<Rent> {
    await prisma.rent.create({
      data: {
        id: data.id.toString(),
        rentedDays: data.rentedDays,
        status: data.status,
        listingId: data.listingId.toString(),
        expiresAt: data.expiresAt,
        userId: data.userId.toString(),
      },
    })
    const rent = Rent.create(
      {
        rentedDays: data.rentedDays,
        listingId: data.listingId,
        userId: data.userId,
        rentedAt: data.rentedAt,
      },
      data.id,
    )
    return rent
  }

  async fetchValidRentsByUserId(userId: UniqueEntityID): Promise<Rent[]> {
    const data = await prisma.rent.findMany({
      where: { userId: userId.toString(), status: 'ACTIVE' },
    })
    const rents = data.map((item) => {
      return Rent.create(
        {
          listingId: new UniqueEntityID(item.listingId),
          rentedDays: item.rentedDays,
          userId: new UniqueEntityID(item.userId),
          rentedAt: item.rentedAt,
        },
        new UniqueEntityID(item.id),
      )
    })
    return rents
  }
}
