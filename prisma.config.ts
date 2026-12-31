import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// Match Next.js env precedence without overriding explicit shell env vars:
// shell env > .env.local > .env
loadEnv({ path: ".env.local" });
loadEnv({ path: ".env" });

function normalizeDatabaseUrl(raw?: string): string | undefined {
  if (!raw) return raw;
  let value = raw.trim();
  if (/^psql\s+/i.test(value)) {
    value = value.replace(/^psql\s+/i, "").trim();
  }
  if (
    (value.startsWith("'") && value.endsWith("'")) ||
    (value.startsWith('"') && value.endsWith('"'))
  ) {
    value = value.slice(1, -1).trim();
  }
  return value;
}

if (process.env.DATABASE_URL) {
  process.env.DATABASE_URL = normalizeDatabaseUrl(process.env.DATABASE_URL);
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    seed: "tsx prisma/seed.ts",
  },
});
