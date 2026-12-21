#!/bin/sh
# Create or update the PostgreSQL schema, then load the library. No sample accounts.
set -eu
cd "$(dirname "$0")/.."

if [ -z "${DATABASE_URL:-}" ] && [ -f .env ]; then
  set -a
  # Local development keeps the connection string in .env. Render sets it in the environment.
  . ./.env
  set +a
fi

if [ -z "${DATABASE_URL:-}" ]; then
  echo "DATABASE_URL is required. Use a Neon or local PostgreSQL connection string." >&2
  exit 1
fi

APP_URL="$DATABASE_URL"
if [ -n "${DIRECT_URL:-}" ]; then
  MIGRATE_URL="$DIRECT_URL"
else
  MIGRATE_URL="$(node scripts/direct-url.mjs "$APP_URL")"
fi

npx prisma generate
DATABASE_URL="$MIGRATE_URL" npx prisma migrate deploy

if printf '%s' "$APP_URL" | grep -q -- "-pooler"; then
  export DATABASE_URL="$(node scripts/pooled-url.mjs "$APP_URL")"
else
  export DATABASE_URL="$APP_URL"
fi

npx tsx prisma/seed.ts
