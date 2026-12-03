import 'dotenv/config';
import { prisma } from './prisma.js';

async function main(): Promise<void> {
  try {
    await prisma.$connect();

    const result = await prisma.$queryRaw<
      Array<{ database: string; username: string }>
    >`
      SELECT
        current_database() AS database,
        current_user AS username
    `;

    console.log('Prisma database connection: SUCCESS');
    console.log(result[0]);
  } catch (error) {
    console.error('Prisma database connection: FAILED');
    console.error(error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

await main();