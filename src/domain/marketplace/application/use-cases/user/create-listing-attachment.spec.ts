import { describe, it, expect, beforeEach } from 'vitest'
import { InMemoryListingAttachmentRepository } from '../../repositories/in-memory/in-memory-listing-attachments-repository'
import { InMemoryUserRepository } from '../../repositories/in-memory/in-memory-user-repository'
import { CreateListingAttachmentUseCase } from './create-listing-attachment'
import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { CreateCustomerUseCase } from '../costumer/create-customer'
import { ResourceNotFoundError } from '../errors/resource-not-found-error'

describe('CreateListingAttachmentUseCase', () => {
  let listingAttachmentRepository: InMemoryListingAttachmentRepository
  let userRepository: InMemoryUserRepository
  let createListingAttachmentUseCase: CreateListingAttachmentUseCase

  beforeEach(() => {
    listingAttachmentRepository = new InMemoryListingAttachmentRepository()
    userRepository = new InMemoryUserRepository()
    createListingAttachmentUseCase = new CreateListingAttachmentUseCase(
      listingAttachmentRepository,
      userRepository,
    )
  })

  it('deve criar um attachment se o usuário existir', async () => {
    const customer = await new CreateCustomerUseCase(userRepository).execute({
      email: 'test@example.com',
      password: '12345678',
    })

    const result = await createListingAttachmentUseCase.execute({
      userId: customer.id,
      url: 'http://example.com/attachment.jpg',
    })

    if (result instanceof ResourceNotFoundError) {
      throw new Error('Não deveria retornar erro para usuário existente')
    }
    expect(result).toHaveProperty('id')
    expect(result.url).toBe('http://example.com/attachment.jpg')
    expect(listingAttachmentRepository.items.length).toBe(1)
  })

  it('deve retornar erro se o usuário não existir', async () => {
    const result = await createListingAttachmentUseCase.execute({
      userId: new UniqueEntityID('non-existent'),
      url: 'http://example.com/attachment.jpg',
    })

    expect(result).toBeInstanceOf(ResourceNotFoundError)
    if (result instanceof ResourceNotFoundError) {
      expect(result.message).toBe('User not found.')
    }
    expect(listingAttachmentRepository.items.length).toBe(0)
  })
})
