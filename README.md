# GRADIENT · UABC exam simulator

React + Vite frontend with Supabase (Postgres, Auth) as the backend.

- `landing.html`: the public landing page, with the login and sign-up modals (`src/landing/auth.js`).
- `index.html` + `src/`: the React app (`/portal`, `/dashboard`). Logged-out visitors are sent to the landing login.
- `supabase/migrations/`: the database schema, one SQL file per change. This folder is the source of truth: never change tables by hand in the Supabase dashboard.

## Local development

Requires Node 20+ and Docker Desktop (running).

```sh
npm install
npx supabase start        # local Postgres, Auth and Studio in Docker (first run downloads images)
npx supabase status       # shows the local URL and keys
```

Create `.env.local` (git-ignored; it overrides `.env` while developing):

```sh
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=<PUBLISHABLE_KEY from `npx supabase status`>
```

```sh
npm run dev               # http://localhost:5173
```

Local tools:

- Supabase Studio (browse tables, users): http://127.0.0.1:54323
- Mailpit (emails Auth would send): http://127.0.0.1:54324

## Changing the database

```sh
npx supabase migration new <name>   # creates supabase/migrations/<timestamp>_<name>.sql
npx supabase db reset               # rebuilds the local database from all migrations
```

Pushing migrations to the cloud project (`npx supabase link`, then `npx supabase db push`) needs a one-time `npx supabase login`.
