import 'dotenv/config';

function getPort(): number {
  const rawPort = process.env['PORT'] ?? '4000';
  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535');
  }

  return port;
}

function getHost(): string {
  const host = process.env['HOST'] ?? '127.0.0.1';

  if (host.trim().length === 0) {
    throw new Error('HOST cannot be empty');
  }

  return host;
}

export const env = {
  nodeEnv: process.env['NODE_ENV'] ?? 'development',
  port: getPort(),
  host: getHost(),
};