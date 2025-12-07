import { describe, it, expect, beforeEach } from 'vitest'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { LoginUseCase } from './login'
import { Customer } from '../../../enterprise/entities/customer'
import { hash } from 'bcrypt'
import { globalSaltRounds } from '@/domain/marketplace/enterprise/entities/@BaseUser'
import { InvalidCredentialsError } from '../errors/invalid-credentials-error'

describe('LoginUseCase', () => {
  let userRepository: InMemoryUserRepository
  let loginUseCase: LoginUseCase

  beforeEach(async () => {
    userRepository = new InMemoryUserRepository()
    loginUseCase = new LoginUseCase(userRepository)

    const passwordHash = await hash('Password123', globalSaltRounds)
    const customer = Customer.create({
      email: 'test@example.com',
      passwordHash,
    })

    await userRepository.createCustomer(customer)
  })

  it('should authenticate with valid credentials', async () => {
    const result = await loginUseCase.execute({
      email: 'test@example.com',
      password: 'Password123',
    })
    expect(result.user).toBeDefined()
  })

  it('should not authenticate with invalid password', async () => {
    await expect(
      loginUseCase.execute({
        email: 'test@example.com',
        password: 'wrongPassword',
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })

  it('should not authenticate with non-existent email', async () => {
    await expect(
      loginUseCase.execute({
        email: 'notfound@example.com',
        password: 'Password123',
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError)
  })
})
