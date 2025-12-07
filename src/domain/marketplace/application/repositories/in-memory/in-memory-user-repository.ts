import { Admin } from '@/domain/marketplace/enterprise/entities/admin'
import { UserRepository } from '../user-repository'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { Customer } from '@/domain/marketplace/enterprise/entities/customer'

export class InMemoryUserRepository implements UserRepository {
  public items: (Customer | Admin)[] = []

  async findByEmail(email: string) {
    const user = await this.items.find((item) => item.email === email)
    if (!user) return null
    return user
  }

  async findById(id: UniqueEntityID) {
    const user = await this.items.find((item) => item.id.equals(id))
    if (!user) return null
    return user
  }

  async isAdmin(id: UniqueEntityID): Promise<boolean> {
    const user = await this.findById(id)

    return user instanceof Admin
  }

  async createAdmin(admin: Admin): Promise<Admin> {
    this.items.push(admin)
    return admin
  }

  async createCustomer(customer: Customer): Promise<Customer> {
    this.items.push(customer)
    return customer
  }
}
