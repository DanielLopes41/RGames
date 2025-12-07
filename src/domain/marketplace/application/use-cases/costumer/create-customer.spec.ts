import { expect, test } from 'vitest'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { CreateCustomerUseCase } from './create-customer'
import { Customer } from '@/domain/marketplace/enterprise/entities/customer'

test('create a customer', async () => {
  const userRepository = new InMemoryUserRepository()
  const sut = new CreateCustomerUseCase(userRepository)

  const customer = await sut.execute({
    email: 'testExample@gmail.com',
    password: 'test12345',
  })
  expect(userRepository.items[0]).toEqual(customer)
  expect(customer).toBeInstanceOf(Customer)
})
