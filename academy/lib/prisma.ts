import { PrismaClient } from "@prisma/client";

// Standard Next.js dev-hot-reload-safe Prisma singleton. In development,
// Next.js clears the Node.js module cache on every request in some setups,
// which would otherwise exhaust the SQLite connection pool by creating a new
// PrismaClient per request. Stashing the client on `globalThis` avoids that.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
