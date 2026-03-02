import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const connectionString = process.env.DATABASE_URL!;

const adapter = new PrismaPg({ connectionString });

const createPrismaClient = () => {
  return new PrismaClient({ adapter });
};

const globalPrismaClient = globalThis as {
  prisma?: ReturnType<typeof createPrismaClient>;
};

export const db =
  globalPrismaClient.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalPrismaClient.prisma = db;
}