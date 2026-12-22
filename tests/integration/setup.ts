import { existsSync } from 'node:fs';

if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

// Integration tests run against their own database so cleanup never touches development data.
const testDatabaseUrl = process.env.TEST_DATABASE_URL;
if (testDatabaseUrl === undefined || testDatabaseUrl === '') {
  throw new Error(
    'Set TEST_DATABASE_URL to run integration tests (see .env.example).',
  );
}
process.env.DATABASE_URL = testDatabaseUrl;
