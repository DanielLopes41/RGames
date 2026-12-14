import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import '@fastify/jwt'
declare module 'fastify' {
  interface FastifyRequest {
    userId?: UniqueEntityID
    userRole?: 'admin' | 'customer'
  }
}
