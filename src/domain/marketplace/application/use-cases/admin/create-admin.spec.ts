import { expect, test } from 'vitest'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { CreateAdminUseCase } from './create-admin'

test('create a admin', async () => {
  const userRepository = new InMemoryUserRepository()
  const sut = new CreateAdminUseCase(userRepository)

  const admin = await sut.execute({
    email: 'testExample@gmail.com',
    password: 'dan12412512',
  })
  expect(userRepository.items[0]).toEqual(admin)
})
