# Danza Solutions

Monorepo for the Danza Solutions website and its training academy — two separate Next.js apps run together via PM2 (`ecosystem.config.js`).

## Apps

- **`web/`** — the main marketing site: services, industries, portfolio, team, job listings, blog, and testimonials (all in `web/data/*.ts`).
- **`academy/`** — Danza Academy, a courses/training platform with an admin panel backed by Prisma + SQLite (`academy/prisma/schema.prisma`: `Instructor`, `Course`, and related models). Course/curriculum content that doesn't fit SQLite's JSON support is stored as JSON-serialized strings and converted via `academy/lib/course-mapper.ts`.

## Running locally

Each app is independent — install and run them separately:

```bash
cd web
npm install
npm run dev        # http://localhost:3000

cd academy
npm install
cp .env.example .env   # set DATABASE_URL, ADMIN_PASSWORD, ADMIN_SESSION_SECRET
npx prisma migrate dev
npm run dev        # http://localhost:3000 (or another port if web is already running)
```

## Production

`ecosystem.config.js` runs both apps under PM2: `web` on port 4000, `academy` on port 4001.

```bash
pm2 start ecosystem.config.js
```

## Notes

- `academy/.env` (DB URL + admin credentials) is excluded from this repo (see `academy/.gitignore`) — set your own via `academy/.env.example`.
- `academy/prisma/dev.db` (the SQLite database file) is also excluded — run `npx prisma migrate dev` (and `npm run db:seed` if you want sample data) to create your own.
