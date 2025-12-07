import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { Admin } from '../../enterprise/entities/admin'
import { Customer } from '../../enterprise/entities/customer'
export interface UserRepository {
  findById(id: UniqueEntityID): Promise<Customer | Admin | null>
  findByEmail(email: string): Promise<Customer | Admin | null>
  isAdmin(id: UniqueEntityID): Promise<boolean>
  createAdmin(admin: Admin): Promise<Admin>
  createCustomer(customer: Customer): Promise<Customer>
}
