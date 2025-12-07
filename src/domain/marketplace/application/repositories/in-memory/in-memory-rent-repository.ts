import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { RentRepository } from '../rent-repository'
import { Rent } from '@/domain/marketplace/enterprise/entities/rent'
export class InMemoryRentRepository implements RentRepository {
  public items: Rent[] = []

  async fetchAllRents(): Promise<Rent[] | []> {
    const rents = this.items
    return rents
  }

  async update(Rent: Rent) {
    const index = await this.items.findIndex((item) => item.id.equals(Rent.id))
    if (index !== -1) {
      this.items[index] = Rent
    }
  }

  async create(rent: Rent): Promise<Rent> {
    await this.items.push(rent)
    return rent
  }

  async findById(id: UniqueEntityID) {
    const rent = await this.items.find((item) => item.id.equals(id))
    if (!rent) {
      return null
    }
    return rent
  }

  async fetchActiveRentsByUserId(userId: UniqueEntityID): Promise<Rent[] | []> {
    const rents = await this.items.filter(
      (item) => item.userId.equals(userId) && item.status === 'ACTIVE',
    )
    return rents
  }
}
