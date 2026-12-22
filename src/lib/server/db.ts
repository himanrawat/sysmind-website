import 'server-only';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';
import { getServerEnv } from './env';

const DATABASE_CONNECTION_TIMEOUT_MS = 5_000;

function createDatabaseClient() {
  const adapter = new PrismaPg({
    connectionString: getServerEnv().DATABASE_URL,
    connectionTimeoutMillis: DATABASE_CONNECTION_TIMEOUT_MS,
  });
  return new PrismaClient({ adapter });
}

// Kept on globalThis so `next dev` module reloads reuse one connection pool
// instead of opening a new pool on every edit.
const globalForDatabase = globalThis as typeof globalThis & {
  sysmindDatabaseClient?: ReturnType<typeof createDatabaseClient>;
};

export function getDb() {
  globalForDatabase.sysmindDatabaseClient ??= createDatabaseClient();
  return globalForDatabase.sysmindDatabaseClient;
}
