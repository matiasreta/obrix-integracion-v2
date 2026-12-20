import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = global as unknown as { prisma?: PrismaClient };

// En Vercel cada instancia de la función abre su propio pool y la base (Prisma Postgres, conexión
// directa) tiene pocas conexiones: una por instancia y se cierra rápido si queda inactiva.
const poolServerless = process.env.VERCEL ? { max: 1, idleTimeoutMillis: 5000 } : {};

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL, ...poolServerless }),
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
