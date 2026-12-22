import { describe, expect, it } from 'vitest';
import { resolveRequestId } from './request-id';

describe('resolveRequestId', () => {
  it('keeps a well-formed request ID from the ingress', () => {
    const headers = new Headers({ 'x-request-id': 'ingress-1a2b.3c_4d' });
    expect(resolveRequestId(headers)).toBe('ingress-1a2b.3c_4d');
  });

  it('generates an ID when the header is missing', () => {
    expect(resolveRequestId(new Headers())).toMatch(/^[0-9a-f-]{36}$/);
  });

  it('replaces an ID that could corrupt log output', () => {
    const headers = new Headers({ 'x-request-id': 'abc"} {"level":"info' });
    expect(resolveRequestId(headers)).not.toContain('"');
  });

  it('replaces an oversized ID', () => {
    const headers = new Headers({ 'x-request-id': 'a'.repeat(129) });
    expect(resolveRequestId(headers)).toHaveLength(36);
  });
});
