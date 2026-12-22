import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';

const generatedPrismaImports = {
  group: ['@/generated/*', '**/generated/prisma/*'],
  message:
    'Use the database client from @/lib/server/db inside server modules; never import generated Prisma code elsewhere.',
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      'import/no-cycle': 'error',
    },
  },
  {
    files: ['src/**'],
    ignores: ['src/lib/server/logger.ts'],
    rules: {
      // Operational output goes through the structured logger.
      'no-console': 'error',
    },
  },
  {
    files: ['src/**'],
    ignores: ['src/lib/server/env.ts', 'src/instrumentation.ts'],
    rules: {
      'no-restricted-properties': [
        'error',
        {
          object: 'process',
          property: 'env',
          message:
            'Read validated configuration from getServerEnv() in @/lib/server/env.',
        },
      ],
    },
  },
  {
    files: ['src/**'],
    ignores: ['src/lib/server/**', 'src/features/*/server/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [generatedPrismaImports] },
      ],
    },
  },
  // Shared components stay independent of recruitment features and server code,
  // and each atomic-design level imports only from the levels below it
  // (docs/CODING_CONVENTIONS.md section 11).
  ...[
    { level: 'atoms', higher: ['molecules', 'organisms', 'templates'] },
    { level: 'molecules', higher: ['organisms', 'templates'] },
    { level: 'organisms', higher: ['templates'] },
    { level: 'templates', higher: [] },
  ].map(({ level, higher }) => ({
    files: [`src/components/${level}/**`],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            generatedPrismaImports,
            {
              group: ['@/features/*', '@/lib/server/*', '@/content/*'],
              message:
                'Shared components must not import features, server infrastructure or page content; receive data through props.',
            },
            ...higher.map((name) => ({
              group: [`@/components/${name}/*`, `../${name}/*`],
              message: `${level} must not import ${name}: a component imports only from lower levels.`,
            })),
          ],
        },
      ],
    },
  })),
  prettier,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'src/generated/**',
    'playwright-report/**',
    'test-results/**',
  ]),
]);
