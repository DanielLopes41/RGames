import { UserRepository } from '../user-repository'
import { Customer } from '@/domain/marketplace/enterprise/entities/customer'
import { Admin } from '@/domain/marketplace/enterprise/entities/admin'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { prisma } from '@/infra/prisma/prisma'
export class PrismaUserRepository implements UserRepository {
  async findByEmail(email: string) {
    const data = await prisma.user.findUnique({
      where: { email },
    })
    if (!data) {
      return null
    }
    if (data.role === 'admin') {
      return Admin.create(
        {
          email: data.email,
          passwordHash: data.passwordHash,
          createdAt: data.createdAt,
          updatedAt: data.updatedAt ?? undefined,
        },
        new UniqueEntityID(data.id),
      )
    } else if (data.role === 'customer') {
      return Customer.create(
        {
          email: data.email,
          passwordHash: data.passwordHash,
          createdAt: data.createdAt,
          updatedAt: data.updatedAt ?? undefined,
        },
        new UniqueEntityID(data.id),
      )
    }
    return null
  }

  async findById(id: UniqueEntityID) {
    const data = await prisma.user.findUnique({
      where: { id: id.toString() },
    })
    if (!data) {
      return null
    }
    if (data.role === 'admin') {
      return Admin.create(
        {
          email: data.email,
          passwordHash: data.passwordHash,
          createdAt: data.createdAt,
          updatedAt: data.updatedAt ?? undefined,
        },
        new UniqueEntityID(data.id),
      )
    } else if (data.role === 'customer') {
      return Customer.create(
        {
          email: data.email,
          passwordHash: data.passwordHash,
          createdAt: data.createdAt,
          updatedAt: data.updatedAt ?? undefined,
        },
        new UniqueEntityID(data.id),
      )
    }
    return null
  }

  async createAdmin(admin: Admin): Promise<Admin> {
    await prisma.user.create({
      data: {
        id: admin.id.toString(),
        email: admin.email,
        passwordHash: admin.passwordHash,
        role: 'admin',
        createdAt: admin.createdAt,
        updatedAt: admin.updatedAt,
      },
    })
    return admin
  }

  async createCustomer(customer: Customer): Promise<Customer> {
    await prisma.user.create({
      data: {
        id: customer.id.toString(),
        email: customer.email,
        passwordHash: customer.passwordHash,
        role: 'customer',
        createdAt: customer.createdAt,
        updatedAt: customer.updatedAt,
      },
    })
    return customer
  }

  async isAdmin(id: UniqueEntityID): Promise<boolean> {
    const data = await prisma.user.findUnique({
      where: { id: id.toString() },
      select: { role: true },
    })
    return data?.role === 'admin'
  }
}
