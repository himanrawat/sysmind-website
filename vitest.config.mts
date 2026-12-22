import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const sourceDirectory = fileURLToPath(new URL('./src', import.meta.url));

// `server-only` throws unless resolved with the react-server condition. Applying that
// condition to the whole suite would also load React's server build, so only this marker
// is aliased to its empty module (docs/ARCHITECTURE_AND_SYSTEM_DESIGN.md section 5).
const serverOnlyMarker = fileURLToPath(
  new URL('./node_modules/server-only/empty.js', import.meta.url),
);

export default defineConfig({
  resolve: {
    alias: {
      '@': sourceDirectory,
      'server-only': serverOnlyMarker,
    },
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'node',
          include: ['src/**/*.test.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'integration',
          environment: 'node',
          include: ['tests/integration/**/*.integration.test.ts'],
          setupFiles: ['tests/integration/setup.ts'],
        },
      },
    ],
  },
});
