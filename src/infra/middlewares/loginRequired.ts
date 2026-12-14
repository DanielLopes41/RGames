import { UniqueEntityID } from '@/core/entities/unique-entity-id'
import { FastifyReply, FastifyRequest } from 'fastify'

export async function loginRequired(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const payload = await request.jwtVerify<{
      sub?: string | number
      role?: 'admin' | 'customer'
    }>()
    const { sub, role } = payload

    if (!sub) {
      return reply.status(401).send({ message: 'Unauthorized' })
    }

    request.userId = new UniqueEntityID(String(sub))
    request.userRole = role
  } catch {
    return reply.status(401).send({ message: 'Unauthorized' })
  }
}
