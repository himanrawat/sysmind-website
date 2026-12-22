import 'server-only';
import { getDb } from './db';
import { logger } from './logger';

const READINESS_TIMEOUT_MS = 2_000;

export type DatabaseReadiness =
  { ready: true } | { ready: false; reason: 'TIMEOUT' | 'UNREACHABLE' };

export async function checkDatabaseReadiness(
  requestId: string,
): Promise<DatabaseReadiness> {
  // Outside the try block: invalid configuration is a startup fault, not a readiness state.
  const db = getDb();

  let timeoutHandle: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<'TIMEOUT'>((resolve) => {
    timeoutHandle = setTimeout(() => resolve('TIMEOUT'), READINESS_TIMEOUT_MS);
  });

  try {
    const outcome = await Promise.race([
      db.$queryRaw`SELECT 1`.then(() => 'READY' as const),
      timeout,
    ]);
    if (outcome === 'TIMEOUT') {
      logger.warn('database_readiness_timeout', {
        requestId,
        timeoutMs: READINESS_TIMEOUT_MS,
      });
      return { ready: false, reason: 'TIMEOUT' };
    }
    return { ready: true };
  } catch (error) {
    logger.error('database_readiness_failed', {
      requestId,
      errorName: error instanceof Error ? error.name : 'UnknownError',
      errorMessage: error instanceof Error ? error.message : null,
    });
    return { ready: false, reason: 'UNREACHABLE' };
  } finally {
    clearTimeout(timeoutHandle);
  }
}
