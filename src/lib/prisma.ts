/**
 * Prisma Client singleton — prevents hot-reload creating multiple connections in Next.js dev mode.
 *
 * WHY: Next.js App Router hot-reloads modules during development, which would create
 * a new PrismaClient (and thus a new DB connection pool) on every module reload.
 * Caching the client on `globalThis` ensures exactly one connection pool exists.
 *
 * @see https://www.prisma.io/docs/orm/more/help-and-troubleshooting/nextjs-help
 */
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
