# FreelanceFlow

> AI-powered personal finance app for freelancers — know exactly what you owe, what you earned, and what to set aside.

FreelanceFlow connects to your income sources (Stripe, PayPal, Wise, bank accounts), automatically categorizes transactions, fills your tax bucket, and generates invoices — all in one place.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Web Frontend | Next.js 14 (App Router) + TypeScript + Tailwind CSS |
| Mobile | React Native + Expo |
| Backend API | Node.js + Fastify + TypeScript |
| Database | PostgreSQL via Prisma ORM |
| Auth | Supabase Auth |
| Job Queue | BullMQ + Redis |
| Email | Resend |
| Monorepo | pnpm workspaces |

---

## Project Structure

```
freelanceflow/
├── apps/
│   ├── web/          # Next.js web app
│   └── api/          # Fastify REST API
├── packages/
│   └── shared/       # Shared types and utilities
├── .github/
│   └── workflows/
│       └── ci.yml    # Lint + typecheck CI
├── README.md
├── package.json
└── pnpm-workspace.yaml
```

---

## Getting Started

### Prerequisites

- Node.js >= 20
- pnpm >= 8 (`npm install -g pnpm`)
- PostgreSQL (local or remote)
- Redis (local or remote)

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/lapyu/freelanceflow.git
cd freelanceflow

# 2. Install dependencies
pnpm install

# 3. Configure environment variables
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env
# Edit both files with your credentials

# 4. Generate Prisma client and push schema
pnpm --filter api db:generate
pnpm --filter api db:push

# 5. Start development servers
pnpm dev
```

- Web: [http://localhost:3000](http://localhost:3000)
- API: [http://localhost:3001](http://localhost:3001)

---

## Phase Roadmap

### Phase 0 — Foundation (current)
- [x] Monorepo scaffold (pnpm workspaces)
- [x] Next.js web app with TypeScript + Tailwind
- [x] Fastify API with TypeScript
- [x] PostgreSQL schema via Prisma
- [x] BullMQ + Redis queue config
- [x] Supabase Auth config placeholder
- [x] Resend email config placeholder
- [x] GitHub Actions CI (lint + typecheck)

### Phase 1 — Auth & Onboarding
- [ ] Supabase Auth integration (sign up, sign in, magic link)
- [ ] User profile creation on first login
- [ ] Onboarding flow (connect first income source)
- [ ] Protected routes on web and API

### Phase 2 — Income Source Integrations
- [ ] Stripe Connect integration
- [ ] PayPal API integration
- [ ] Wise API integration
- [ ] Manual transaction entry
- [ ] Background sync jobs via BullMQ

### Phase 3 — AI Categorization & Tax Engine
- [ ] Transaction categorization (business vs. personal) via LLM
- [ ] Automatic tax bucket allocation on income
- [ ] Tax projection and quarterly estimates
- [ ] Expense deduction suggestions

### Phase 4 — Invoicing
- [ ] Invoice creation and management
- [ ] PDF generation
- [ ] Email delivery via Resend
- [ ] Payment tracking and overdue alerts
- [ ] Stripe payment links on invoices

### Phase 5 — Mobile & Polish
- [ ] React Native + Expo mobile app
- [ ] Push notifications (tax reminders, overdue invoices)
- [ ] Dashboard analytics and charts
- [ ] Export to CSV / accountant-ready reports

---

## Contributing

This is a private project. See internal docs for development guidelines.

---

## License

Private — All rights reserved.
