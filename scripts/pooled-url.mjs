const raw = process.argv[2] || process.env.DATABASE_URL || "";
if (!raw) {
  console.error("DATABASE_URL is missing.");
  process.exit(1);
}
let url;
try {
  url = new URL(raw);
} catch {
  process.stdout.write(raw);
  process.exit(0);
}
if (url.hostname.includes("-pooler")) {
  url.searchParams.set("pgbouncer", "true");
  if (!url.searchParams.has("connection_limit")) url.searchParams.set("connection_limit", "5");
}
if (url.hostname.endsWith("neon.tech") && !url.searchParams.has("sslmode")) {
  url.searchParams.set("sslmode", "require");
}
process.stdout.write(url.toString());
