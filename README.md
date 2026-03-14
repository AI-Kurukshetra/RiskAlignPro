# RiskAlign Pro

RiskAlign Pro is a fintech SaaS MVP for financial advisors to assess client risk tolerance, analyze portfolio risk, and generate risk alignment reports.

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Supabase Auth, Postgres, Storage, Realtime
- Recharts
- React Query
- Vercel deployment target

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env.local
```

3. Start the app:

```bash
npm run dev
```

If Supabase variables are missing, the app runs in seeded demo mode with in-memory data so the UI, APIs, and PDF export can still be evaluated locally.

## Environment Variables

Use the following variables in local development and Vercel:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=
```

## Supabase Setup

1. Create a new Supabase project.
2. In the SQL editor, run [schema.sql](/C:/risk-align/supabase/schema.sql).
3. In Authentication, enable Email and Magic Link providers.
4. Add the local callback URL: `http://localhost:3000/auth/callback`.
5. Add the Vercel callback URL after deployment: `https://your-domain/auth/callback`.
6. Copy the project URL, anon key, and service role key into `.env.local` and Vercel project settings.

## Vercel Deployment

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Add the four environment variables from `.env.example`.
4. Deploy with the default Next.js framework preset.
5. After deployment, add the Vercel URL as a Supabase Auth redirect URL.

## Project Structure

- `app/`: App Router pages and API routes
- `components/`: dashboard, auth, chart, and form components
- `hooks/`: React Query hooks
- `lib/`: env handling, Supabase clients, mock persistence
- `services/`: domain services and PDF generation
- `types/`: shared TypeScript models
- `utils/`: risk, portfolio, alignment algorithms
- `supabase/`: SQL schema and seed data

## Core Algorithms

- Risk score: weighted questionnaire answers normalized to a 1-100 Risk Number
- Portfolio risk: combines mock security volatility, beta exposure, and concentration
- Alignment engine: compares portfolio risk to client suitability and emits recommendations
- Market data service: mock ETF dataset with provider-ready service structure
