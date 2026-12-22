# Sysmind

Recruitment agency website with a custom admin panel. Read these before changing code (kept locally in `docs/`, not committed):

- [Architecture and System Design](./docs/ARCHITECTURE_AND_SYSTEM_DESIGN.md)
- [Coding Conventions](./docs/CODING_CONVENTIONS.md)
- [Architecture decisions](./docs/adr/)
- [Structure changelog](./docs/structure-changelog.md)
- [Versions](./docs/versions.md)

## Requirements

- Node.js 26 (see `.nvmrc`) and npm
- Docker, for the local PostgreSQL database

## Local setup

```bash
cp .env.example .env          # then set a local-only password in both places
npm install                   # also generates the Prisma client
docker compose up -d --wait   # PostgreSQL with sysmind and sysmind_test databases
npm run dev
```

Open http://localhost:3000. Readiness: http://localhost:3000/api/health/ready.

## Scripts

| Command                                   | Purpose                                                                      |
| ----------------------------------------- | ---------------------------------------------------------------------------- |
| `npm run dev`                             | Development server                                                           |
| `npm run build` / `npm run start`         | Production build and server                                                  |
| `npm run lint`                            | ESLint, including import boundary rules                                      |
| `npm run typecheck`                       | Route type generation and TypeScript                                         |
| `npm run format` / `npm run format:check` | Prettier                                                                     |
| `npm test`                                | Unit tests (Vitest)                                                          |
| `npm run test:integration`                | Integration tests against `TEST_DATABASE_URL`                                |
| `npm run test:e2e`                        | Browser smoke tests (Playwright); run `npx playwright install chromium` once |
| `npm run db:migrate`                      | Create and apply a development migration                                     |
| `npm run db:deploy`                       | Apply committed migrations (deployment)                                      |
