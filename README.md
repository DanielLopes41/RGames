# RGames API

API REST em **Node.js + TypeScript + Fastify** para um marketplace de compra e aluguel de contas de jogos, estruturada com princípios de **Clean Architecture e DDD**, autenticação JWT com controle de perfil (`admin` / `customer`), upload de imagens no Cloudinary, checkout com Stripe (cartão e Pix), webhook assinado e job agendado para expiração de aluguéis.

- **Front-end (RGames-Web):** https://rgames-web.vercel.app ([Repositório](https://github.com/DanielLopes41/RGames-Web))

## Stack

- **Runtime & HTTP:** Node.js, TypeScript, Fastify (`@fastify/jwt`, `@fastify/cookie`, `@fastify/cors`, `@fastify/multipart`)
- **Banco de dados & ORM:** PostgreSQL, Prisma (`Decimal` para valores monetários)
- **Validação & Segurança:** Zod, bcrypt, middlewares de autenticação (`loginRequired`) e autorização (`adminRequired`)
- **Integrações:** Stripe Checkout + Webhook com verificação de assinatura (`stripe.webhooks.constructEvent`), Cloudinary, `node-cron`
- **Testes:** Vitest com repositórios `in-memory`

## Arquitetura

- `src/core/` — classes base (`Entity`, `AggregateRoot`, `UniqueEntityID`, `WatchedList`, `UseCaseError`)
- `src/domain/marketplace/enterprise/` — entidades de domínio (`Admin`, `Customer`, `Listing`, `ListingAttachment`, `Rent`) e value objects (`Slug`)
- `src/domain/marketplace/application/` — casos de uso, interfaces de repositórios e implementações (`in-memory` e `prisma`)
- `src/infra/` — controllers HTTP, rotas, middlewares, factories, Prisma, Cloudinary e Stripe
- `src/jobs/` — agendamento diário (`expire-rents-job.ts`) para expiração de aluguéis vencidos

## Principais Funcionalidades

- Cadastro e autenticação de clientes e administradores via JWT (`accessToken` + `refreshToken` em cookie `httpOnly`)
- Criação de administradores restrita a usuários autenticados com role `admin` (`POST /admin`)
- Criação, edição e remoção de anúncios com até 5 fotos no Cloudinary
- Fluxo de moderação administrativa (anúncios pendentes por ordem de antiguidade ou mais recentes)
- Checkout de aluguel via Stripe (`POST /rent/listing`) e confirmação via webhook assinado (`POST /webhooks/stripe`)
- Expiração automática diária de aluguéis ativos

A documentação detalhada das rotas está disponível em [API-README.md](./API-README.md).

## Variáveis de Ambiente

Copie `.env.example` para `.env` e configure as variáveis:

```env
PORT=3333
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/rgames?schema=public"
JWT_SECRET="replace-with-a-strong-random-secret"
CORS_ORIGIN="http://localhost:3000"

CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"

STRIPE_SECRET_KEY="sk_test_replace_me"
STRIPE_WEBHOOK_SECRET="whsec_replace_me"
STRIPE_SUCCESS_URL="http://localhost:3000/success"
STRIPE_CANCEL_URL="http://localhost:3000/cancel"
```

## Como Executar Localmente

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run build
npm start
```

> Nota: após atualizar o campo `price` de `Float` para `Decimal(10, 2)` no `prisma/schema.prisma`, execute `npx prisma migrate dev --name change_price_to_decimal` contra seu banco PostgreSQL para gerar e aplicar a migration correspondente.

## Testes

```bash
npm test
```
