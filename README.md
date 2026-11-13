# Pazarama.com Clone

Vue 3 e-commerce frontend (Atomic Design) with a local Express API and PostgreSQL.

## Stack

- **Client:** Vue 3, Vite, Vue Router, Pinia — `atoms` → `molecules` → `organisms` → `templates` → `pages`
- **API:** Express REST on port 3001 (Vite proxies `/api`)
- **DB:** PostgreSQL (Docker Compose or local install)

## Setup

1. Start Postgres (pick one):

```bash
docker compose up -d
```

Or local PostgreSQL 16+: create role/db `pazarama` / password `pazarama`, then:

```bash
psql -U postgres -f server/scripts/init-db.sql
```

2. Configure env:

```bash
copy .env.example .env
```

3. Install, seed, run:

```bash
npm install
npm run seed
npm run expand-catalog
npm run dev
```

- App: http://localhost:5173
- API: http://localhost:3001

Demo account after seed: `demo@pazarama.local` / `demo1234`

Optional: drop scraped batches into `server/data/checkpoints/*.json` and run `npm run ingest`.

## Notes

Prices are stored as integer kuruş. The Vue app talks only to the local API — never directly to the database. Catalog freeze target is ~4000 SKU-unique products.
