import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { Rent } from '../../enterprise/entities/rent'

export interface RentRepository {
  create(rent: Rent): Promise<Rent>
  findById(id: UniqueEntityID): Promise<Rent | null>
  fetchActiveRentsByUserId(userId: UniqueEntityID): Promise<Rent[] | []>
  fetchAllRents(): Promise<Rent[] | []>
  update(Rent: Rent): Promise<void>
}
