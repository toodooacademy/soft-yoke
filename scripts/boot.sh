#!/bin/sh
# Start Easy Yoke against PostgreSQL (Neon or any Postgres).
# Migrations use a direct connection. The app uses the pooled Neon host when one was given.
set -eu
cd "$(dirname "$0")/.."

if [ -z "${DATABASE_URL:-}" ] && [ -f .env ]; then
  set -a
  . ./.env
  set +a
fi

if [ -z "${DATABASE_URL:-}" ]; then
  echo "DATABASE_URL is required. Use a Neon PostgreSQL connection string." >&2
  exit 1
fi

APP_URL="$DATABASE_URL"
if [ -n "${DIRECT_URL:-}" ]; then
  MIGRATE_URL="$DIRECT_URL"
else
  MIGRATE_URL="$(node scripts/direct-url.mjs "$APP_URL")"
fi

echo "Applying database schema..."
DATABASE_URL="$MIGRATE_URL" npx prisma migrate deploy

if printf '%s' "$APP_URL" | grep -q -- "-pooler"; then
  export DATABASE_URL="$(node scripts/pooled-url.mjs "$APP_URL")"
else
  export DATABASE_URL="$APP_URL"
fi

echo "Refreshing the library..."
npx tsx prisma/seed.ts
exec npx next start -H 0.0.0.0 -p "${PORT:-4721}"
