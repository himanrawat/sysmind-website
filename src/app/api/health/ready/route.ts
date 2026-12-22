import { checkDatabaseReadiness } from '@/lib/server/database-readiness';
import { resolveRequestId } from '@/lib/server/request-id';

const NO_STORE = { 'Cache-Control': 'no-store' };

export async function GET(request: Request) {
  const requestId = resolveRequestId(request.headers);
  const readiness = await checkDatabaseReadiness(requestId);

  if (readiness.ready) {
    return Response.json({ status: 'ready' }, { headers: NO_STORE });
  }

  // No dependency details in the response; operators use the request ID to find them in logs.
  return Response.json(
    {
      code: 'DEPENDENCY_UNAVAILABLE',
      message: 'The service is not ready.',
      requestId,
    },
    { status: 503, headers: NO_STORE },
  );
}
