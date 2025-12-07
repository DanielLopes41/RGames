import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { RentRepository } from '../../repositories/rent-repository'

export class FetchActiveRentsUseCase {
  constructor(private RentRepository: RentRepository) {}

  async execute(userId: UniqueEntityID) {
    const rents = this.RentRepository.fetchActiveRentsByUserId(userId)
    return rents
  }
}
