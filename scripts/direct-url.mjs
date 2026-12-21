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
url.hostname = url.hostname.replace(/-pooler(?=\.)/, "");
url.searchParams.delete("pgbouncer");
url.searchParams.delete("connection_limit");
if (url.hostname.endsWith("neon.tech") && !url.searchParams.has("sslmode")) {
  url.searchParams.set("sslmode", "require");
}
process.stdout.write(url.toString());
