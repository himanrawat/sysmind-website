import 'server-only';

// Accept an ingress-supplied ID only when it is short and log-safe; otherwise generate one.
const INCOMING_REQUEST_ID_PATTERN = /^[A-Za-z0-9._-]{1,128}$/;

export function resolveRequestId(headers: Headers): string {
  const incomingRequestId = headers.get('x-request-id');
  if (
    incomingRequestId !== null &&
    INCOMING_REQUEST_ID_PATTERN.test(incomingRequestId)
  ) {
    return incomingRequestId;
  }
  return crypto.randomUUID();
}
