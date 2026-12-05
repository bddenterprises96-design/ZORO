import "server-only";

import { PrismaClient } from "@prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";
import { getCloudflareContext } from "@opennextjs/cloudflare";

const globalForPrisma = globalThis as typeof globalThis & {
  prisma?: PrismaClient;
};

export async function getPrisma() {
  if (globalForPrisma.prisma) return globalForPrisma.prisma;

  const { env } = await getCloudflareContext({ async: true });
  if (!env.DB) {
    throw new Error("The Cloudflare D1 binding \"DB\" is not configured.");
  }

  globalForPrisma.prisma = new PrismaClient({
    adapter: new PrismaD1(env.DB),
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

  return globalForPrisma.prisma;
}
