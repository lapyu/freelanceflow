# FreelanceFlow — API

Fastify backend for FreelanceFlow, built with TypeScript, Prisma, BullMQ, and Supabase Auth.

## Stack

- **Framework**: Fastify 4
- **Language**: TypeScript
- **ORM**: Prisma (PostgreSQL)
- **Job Queue**: BullMQ + Redis
- **Auth**: Supabase Auth (JWT verification)
- **Email**: Resend

## Structure

```
src/
├── index.ts        # Server bootstrap
├── routes/         # Fastify route handlers
├── plugins/        # Fastify plugins (auth, db, etc.)
├── services/       # Business logic layer
├── jobs/           # BullMQ queues and workers
├── lib/            # External service clients (prisma, redis, resend)
├── types/          # Local TypeScript types
└── prisma/         # Prisma schema lives at ../prisma/schema.prisma
```

## Development

```bash
cp .env.example .env
# Fill in your environment variables

# Generate Prisma client
pnpm db:generate

# Push schema to DB (dev only)
pnpm db:push

# Start dev server (hot reload)
pnpm dev
```

Server runs at [http://localhost:3001](http://localhost:3001).

## Database Commands

| Command | Description |
|---|---|
| `pnpm db:generate` | Generate Prisma client |
| `pnpm db:push` | Push schema changes (dev) |
| `pnpm db:migrate` | Create and apply migration |
| `pnpm db:studio` | Open Prisma Studio GUI |
