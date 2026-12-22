import type { Instrumentation } from 'next';

export async function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;

  const { verifyStartupConfiguration } = await import('./lib/server/startup');
  verifyStartupConfiguration();
}

export const onRequestError: Instrumentation.onRequestError = async (
  error,
  request,
  context,
) => {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return;

  const { logger } = await import('./lib/server/logger');
  const { resolveRequestId } = await import('./lib/server/request-id');
  const requestHeaders = new Headers();
  const incomingRequestId = request.headers['x-request-id'];
  if (typeof incomingRequestId === 'string')
    requestHeaders.set('x-request-id', incomingRequestId);

  logger.error('request_failed', {
    requestId: resolveRequestId(requestHeaders),
    method: request.method,
    path: request.path,
    routePath: context.routePath,
    routeType: context.routeType,
    errorName: error instanceof Error ? error.name : 'UnknownError',
    errorDigest:
      typeof error === 'object' && error !== null && 'digest' in error
        ? String(error.digest)
        : null,
  });
};
