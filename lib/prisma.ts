import { PrismaClient } from "@prisma/client";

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

const normalizedDatabaseUrl = normalizeDatabaseUrl(process.env.DATABASE_URL);
if (normalizedDatabaseUrl) {
  process.env.DATABASE_URL = normalizedDatabaseUrl;
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    ...(normalizedDatabaseUrl ? { datasources: { db: { url: normalizedDatabaseUrl } } } : {}),
  });

if (!globalForPrisma.prisma) globalForPrisma.prisma = prisma;

/** Safely narrows an unknown caught error to check a Prisma error code without relying on runtime class identity. */
export function isPrismaKnownError(error: unknown, code: string): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === code
  );
}
