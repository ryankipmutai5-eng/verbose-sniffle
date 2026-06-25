# How to run the migration + seed locally

1) Create a Postgres database (local or Supabase) and set DATABASE_URL in backend/.env
2) If using Prisma migrations run:
   npx prisma migrate deploy  # for applying committed SQL migrations, or
   npx prisma migrate dev --name init  # to generate and apply migrations using schema.prisma
3) To run the SQL migration included in this repo manually (if not using Prisma migrations):
   psql "$DATABASE_URL" -f backend/prisma/migrations/0001_init/migration.sql
4) Install deps and run seed:
   cd backend
   npm install
   npx prisma generate
   npm run prisma:seed

Notes
- The migration SQL attempts to mirror the Prisma schema but if you prefer to use `prisma migrate` that is the recommended flow.
- Seed script uses Prisma Client to create sample admin, provider and a sample job. It will log and continue if migrations are not yet applied.
