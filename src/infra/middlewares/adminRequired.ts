import { FastifyReply, FastifyRequest } from 'fastify'

export async function adminRequired(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  if (!request.userId || request.userRole !== 'admin') {
    return reply
      .status(403)
      .send({ message: 'Forbidden: administrator access required' })
  }
}
