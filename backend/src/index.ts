
import 'dotenv/config';
import app from './app.js';
import { env } from './config/env.js';
import { prisma } from './db/prisma.js';

async function startServer(): Promise<void> {
  try {
    await prisma.$connect();

    console.log('PostgreSQL connection established.');

    const server = app.listen(env.port, env.host, () => {
      console.log(
        `SPtwin API running at http://${env.host}:${env.port}`,
      );

      console.log(`Environment: ${env.nodeEnv}`);
    });

    let shuttingDown = false;

    async function shutdown(signal: string): Promise<void> {
      if (shuttingDown) {
        return;
      }

      shuttingDown = true;
      console.log(`\n${signal} received. Shutting down SPtwin API...`);

      server.close(async (error) => {
        if (error) {
          console.error('HTTP server shutdown error:', error);
          process.exitCode = 1;
        }

        try {
          await prisma.$disconnect();
          console.log('PostgreSQL connection closed.');
        } catch (disconnectError) {
          console.error(
            'Database disconnection error:',
            disconnectError,
          );
          process.exitCode = 1;
        }
      });
    }

    process.on('SIGINT', () => {
      void shutdown('SIGINT');
    });

    process.on('SIGTERM', () => {
      void shutdown('SIGTERM');
    });
  } catch (error) {
    console.error('Failed to start SPtwin API:', error);

    await prisma.$disconnect();
    process.exitCode = 1;
  }
}

await startServer();
