import { RentRepository } from '../../repositories/rent-repository'

export class ExpireRentsUseCase {
  constructor(private rentRepository: RentRepository) {}

  async execute() {
    const allActiveRents = await this.rentRepository.fetchAllRents()
    const now = new Date()
    for (const rent of allActiveRents) {
      if (
        !rent.isPermanent &&
        rent.expiresAt < now &&
        rent.status === 'ACTIVE'
      ) {
        rent.expire()
        if (this.rentRepository.update) {
          await this.rentRepository.update(rent)
        }
      }
    }
  }
}
