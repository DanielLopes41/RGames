import { FastifyRequest, FastifyReply } from 'fastify'
import z, { ZodError } from 'zod'
import { makeLoginUseCase } from '../factories/make-login-use-case'
import { NotAllowedError } from '@/domain/marketplace/application/use-cases/errors/not-allowed-error'
import { InvalidCredentialsError } from '@/domain/marketplace/application/use-cases/errors/invalid-credentials-error'
import { makeCreateAdminUseCase } from '../factories/make-create-admin-use-case'
import { makeCreateCustomerUseCase } from '../factories/make-create-customer-use-case'
import { AlreadyExistsUserError } from '@/domain/marketplace/application/use-cases/errors/already-exists-user-error'

export async function LoginController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const loginSchema = z.object({
      email: z.email(),
      password: z.string(),
    })
    const data = loginSchema.parse(request.body)
    const loginUseCase = makeLoginUseCase()

    const isValidLogin = await loginUseCase.execute({
      email: data.email,
      password: data.password,
    })

    if (!isValidLogin) {
      throw new NotAllowedError()
    }

    const accessToken = await reply.jwtSign(
      { role: isValidLogin.user.role },
      { sub: String(isValidLogin.user.id), expiresIn: '15m' },
    )

    const refreshToken = await reply.jwtSign(
      { role: isValidLogin.user.role },
      { sub: String(isValidLogin.user.id), expiresIn: '7d' },
    )
    reply.setCookie('refreshToken', refreshToken, {
      httpOnly: true,
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    })
    return reply
      .status(200)
      .send({ accessToken, message: 'Login completed successfully' })
  } catch (error) {
    if (error instanceof InvalidCredentialsError) {
      return reply.status(401).send({ message: error.message })
    }
    if (error instanceof NotAllowedError) {
      return reply.status(403).send({ message: error.message })
    }
    return reply.status(500).send({ message: 'Internal server error' })
  }
}
export async function CreateAdminController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const createAdminUseCase = makeCreateAdminUseCase()

    const createAdminSchema = z.object({
      email: z.email(),
      password: z
        .string()
        .min(8, { message: 'Password must be at least 8 characters long.' })
        .max(200, { message: 'Password must be at most 200 characters long.' })
        .regex(/[a-z]/, {
          message: 'Password must contain at least one lowercase letter.',
        })
        .regex(/[A-Z]/, {
          message: 'Password must contain at least one uppercase letter.',
        }),
    })
    const data = createAdminSchema.parse(request.body)

    await createAdminUseCase.execute({
      email: data.email,
      password: data.password,
    })

    return reply.status(201).send({ message: 'Admin created successfully' })
  } catch (error: unknown) {
    const err = error as { code?: string; [k: string]: unknown }
    if (error instanceof AlreadyExistsUserError) {
      return reply.status(409).send({ message: error.message })
    }
    if (error instanceof ZodError) {
      return reply
        .status(400)
        .send({ message: 'Invalid data.', issues: error.issues })
    }
    if (err?.code === 'P2002') {
      return reply
        .status(409)
        .send({ message: 'A user with this email already exists.' })
    }
    reply.server.log.error({ err, route: '/admin' })
    return reply.status(500).send({ message: 'Internal server error' })
  }
}
export async function CreateCustomerController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const createCustomerUseCase = await makeCreateCustomerUseCase()

    const createCustomerSchema = z.object({
      email: z.email(),
      password: z
        .string()
        .min(8, { message: 'Password must be at least 8 characters long.' })
        .max(200, { message: 'Password must be at most 200 characters long.' })
        .regex(/[a-z]/, {
          message: 'Password must contain at least one lowercase letter.',
        })
        .regex(/[A-Z]/, {
          message: 'Password must contain at least one uppercase letter.',
        }),
    })
    const data = createCustomerSchema.parse(request.body)

    await createCustomerUseCase.execute({
      email: data.email,
      password: data.password,
    })

    reply.status(201).send({ message: 'success' })
  } catch (error: unknown) {
    const err = error as { code?: string; [k: string]: unknown }
    if (error instanceof AlreadyExistsUserError) {
      return reply.status(409).send({ message: error.message })
    }

    if (error instanceof ZodError) {
      return reply
        .status(400)
        .send({ message: 'Invalid data.', issues: error.issues })
    }

    // Prisma unique constraint (race) -> map to conflict
    if (err?.code === 'P2002') {
      return reply
        .status(409)
        .send({ message: 'A user with this email already exists.' })
    }

    // log full error to the server logger for debugging and return generic 500
    reply.server.log.error({ err, route: '/customer', body: request.body })
    return reply.status(500).send({ message: 'Internal server error' })
  }
}
export async function RefreshTokenController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  try {
    const refreshToken = request.cookies.refreshToken
    if (!refreshToken) {
      return reply.status(401).send({ message: 'Refresh token missing.' })
    }

    const payload = (await reply.server.jwt.verify(refreshToken)) as {
      sub: string
      role?: 'admin' | 'customer'
    }

    const newAccessToken = await reply.jwtSign(
      { role: payload.role },
      { sub: payload.sub, expiresIn: '15m' },
    )

    const newRefreshToken = await reply.jwtSign(
      { role: payload.role },
      { sub: payload.sub, expiresIn: '7d' },
    )

    reply.setCookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      path: '/',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return reply.send({
      accessToken: newAccessToken,
    })
  } catch (error) {
    return reply
      .status(401)
      .send({ message: 'Invalid or expired refresh token.' })
  }
}
