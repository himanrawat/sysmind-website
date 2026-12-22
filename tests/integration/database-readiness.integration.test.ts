import { afterAll, describe, expect, it } from 'vitest';
import { checkDatabaseReadiness } from '@/lib/server/database-readiness';
import { getDb } from '@/lib/server/db';

describe('checkDatabaseReadiness', () => {
  afterAll(async () => {
    await getDb().$disconnect();
  });

  it('reports ready when PostgreSQL answers', async () => {
    await expect(checkDatabaseReadiness('integration-test')).resolves.toEqual({
      ready: true,
    });
  });
});
