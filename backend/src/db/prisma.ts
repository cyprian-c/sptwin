import { PrismaPg } from '@prisma/adapter-pg';
// The generated Prisma client is outside src, so TypeScript flags it against rootDir.
// @ts-ignore TS6059: generated client is intentionally located outside src.
import { PrismaClient } from '../../generated/prisma/client.js';

const connectionString = process.env['DATABASE_URL'];

if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is required');
}

const adapter = new PrismaPg({
  connectionString,
});

export const prisma = new PrismaClient({
  adapter,
});