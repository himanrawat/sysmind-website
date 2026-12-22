import { describe, expect, it } from 'vitest';
import { parseServerEnv } from './env';

const validSource = {
  NODE_ENV: 'production',
  DATABASE_URL: 'postgresql://app:secret-password@db.internal:5432/sysmind',
};

describe('parseServerEnv', () => {
  it('accepts a complete PostgreSQL configuration', () => {
    expect(parseServerEnv(validSource)).toEqual(validSource);
  });

  it('defaults NODE_ENV to development', () => {
    expect(
      parseServerEnv({ DATABASE_URL: validSource.DATABASE_URL }).NODE_ENV,
    ).toBe('development');
  });

  it('rejects a missing database URL', () => {
    expect(() => parseServerEnv({ NODE_ENV: 'production' })).toThrow(
      'Invalid server configuration: DATABASE_URL',
    );
  });

  it('rejects a non-PostgreSQL database URL', () => {
    expect(() =>
      parseServerEnv({
        ...validSource,
        DATABASE_URL: 'mysql://app@db.internal/sysmind',
      }),
    ).toThrow('DATABASE_URL');
  });

  it('never includes configuration values in the error', () => {
    const source = {
      NODE_ENV: 'staging',
      DATABASE_URL: 'not-a-url-secret-password',
    };
    expect(() => parseServerEnv(source)).toThrow(
      expect.objectContaining({
        message: expect.not.stringContaining('secret-password'),
      }),
    );
  });
});
