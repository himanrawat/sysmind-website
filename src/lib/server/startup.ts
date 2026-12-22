import 'server-only';
import { getServerEnv } from './env';
import { logger } from './logger';

// Called once from src/instrumentation.ts before the server accepts traffic.
export function verifyStartupConfiguration(): void {
  try {
    getServerEnv();
  } catch (error) {
    // Next.js reports a throwing instrumentation hook but keeps the process listening,
    // which would leave a broken server looking alive. Exit so the supervisor sees it.
    logger.error('startup_configuration_invalid', {
      errorMessage: error instanceof Error ? error.message : null,
    });
    process.exit(1);
  }
}
