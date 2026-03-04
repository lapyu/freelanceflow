# FreelanceFlow — Web App

Next.js 14 frontend for FreelanceFlow, built with TypeScript, Tailwind CSS, and Supabase Auth.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Auth**: Supabase Auth
- **Data Fetching**: TanStack Query

## Structure

```
src/
├── app/          # Next.js App Router pages and layouts
├── components/   # Reusable UI components
├── hooks/        # Custom React hooks
├── lib/          # Utility libraries (supabase client, etc.)
├── styles/       # Global styles
└── types/        # Local TypeScript types
```

## Development

```bash
cp .env.example .env.local
# Fill in your environment variables

pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
