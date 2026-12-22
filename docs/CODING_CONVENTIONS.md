# Sysmind Coding Conventions

Status: project coding standard for implementation.

Read alongside [Architecture and System Design](./ARCHITECTURE_AND_SYSTEM_DESIGN.md). This document defines how to name, organize, write, and review code. It does not prescribe visual design.

## 1. Priorities

Write code that another developer can understand without knowing the author's intentions. Prefer explicit business rules, focused modules, and consistent names over clever shortcuts.

- Follow existing project conventions before introducing another pattern.
- Keep changes focused on the requested behavior.
- Make invalid states and failure paths explicit.
- Introduce abstractions when they clarify an existing responsibility or repeated behavior.
- Do not create speculative frameworks, generic base classes, or unused extension points.
- Update architecture records when a change affects system boundaries or operational assumptions.

## 2. File and folder naming

### Standard naming table

| Item | Convention | Example |
| --- | --- | --- |
| Feature folder | Plural domain name, kebab-case | `jobs/`, `applications/`, `enquiries/` |
| Infrastructure folder | Responsibility name, kebab-case | `server/`, `storage/` |
| React component file | Kebab-case, `.tsx` | `job-editor.tsx` |
| React component export | PascalCase | `JobEditor` |
| General TypeScript file | Kebab-case, `.ts` | `format-job-location.ts` |
| Custom hook file | `use-` prefix, kebab-case | `use-unsaved-changes.ts` |
| Custom hook export | `use` prefix, camelCase | `useUnsavedChanges` |
| Service module | Singular domain + `.service.ts` | `job.service.ts` |
| Query module | Singular domain + `.queries.ts` | `job.queries.ts` |
| Repository module | Singular domain + `.repository.ts` | `job.repository.ts` |
| Authorization/policy module | Singular domain + `.policy.ts` | `job.policy.ts` |
| Validation schema module | Singular domain + `.schema.ts` | `job.schema.ts` |
| Shared domain types | Singular domain + `.types.ts` | `job.types.ts` |
| Unit/component test | Subject filename + `.test` | `job.service.test.ts`, `job-editor.test.tsx` |
| Integration test | Behavior + `.integration.test.ts` | `submit-application.integration.test.ts` |
| Browser test | Journey + `.spec.ts` | `publish-job.spec.ts` |
| Test fixture | Descriptive domain name | `applications.ts` |
| Operational script | Verb + object, kebab-case | `create-admin.ts`, `verify-storage.ts` |
| ADR | Sequential number + topic | `0001-use-private-filesystem-storage.md` |
| Runbook | Task or incident, kebab-case | `restore-backup.md` |
| Environment variable | UPPER_SNAKE_CASE | `STORAGE_ROOT` |

Use `.tsx` only when the file contains JSX. A schema or service does not need `.tsx` merely because React code imports it.

Use exact framework/tool filenames where required: `page.tsx`, `layout.tsx`, `route.ts`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `schema.prisma`, `Dockerfile`, and the selected tool's configuration filenames. These take precedence over general naming rules.

Keep the existing document names in `docs/`, including `ARCHITECTURE_AND_SYSTEM_DESIGN.md` and `CODING_CONVENTIONS.md`. Name new topic documents in kebab-case unless a tool convention requires otherwise.

### Naming do's and don'ts

| Do | Don't |
| --- | --- |
| `application-status.ts` | `ApplicationStatus.ts`, `application_status.ts` |
| `job-editor.tsx` | `JobEditorComponent.tsx`, `jobEditor.tsx` |
| `submit-application.ts` | `process-data.ts`, `handler2.ts` |
| `filesystem-storage.ts` | `storage-new.ts`, `storage-final.ts` |
| `jobs/` | `Jobs/`, `jobModule/` |
| Keep one canonical implementation | Copy files into `old/`, `backup/`, or `v2/` without a real version boundary |

Use Git for history. Avoid spaces, case-only filename distinctions, numbered copies, and personal initials in filenames. On Windows, use an intermediate name for a case-only rename so Git records it correctly.

## 3. Where code belongs

```text
src/features/jobs/
  components/
    job-editor.tsx
  server/
    job.service.ts
    job.service.test.ts
    job.queries.ts
    job.repository.ts
    job.policy.ts
  actions.ts
  job.schema.ts
  job.types.ts
```

This is an example, not a requirement to create every file for every feature. Colocate unit tests with the module they cover; put database/storage integration suites in `tests/integration/` and browser journeys in `tests/e2e/`.

| Location | Responsibility |
| --- | --- |
| `src/app/` | Route composition, layouts, request/response boundaries |
| `src/features/<feature>/components/` | Components that know the feature's domain |
| `src/features/<feature>/server/` | Server-only queries, rules, authorization, and persistence |
| `src/features/<feature>/actions.ts` | Thin Server Actions calling feature services |
| `src/components/atoms/` | Smallest UI elements: icon, logo, button link, accent text |
| `src/components/molecules/` | Small groups of atoms with one job: nav links, info row, segmented control |
| `src/components/organisms/` | Self-contained page sections: site header, feature card, home hero |
| `src/components/templates/` | Page frames that place organisms: marketing shell |
| `src/content/` | Version-controlled marketing copy and data passed into components as props |
| `src/lib/server/` | Database client, configuration, logger, storage, other shared server infrastructure |
| `src/content/` | Version-controlled marketing content |
| `src/workers/` | Process entry points that call existing feature services |
| `prisma/` | Database schema and committed migrations |
| `scripts/` | Explicit operational commands |
| `docs/adr/` | Architecture decisions and tradeoffs |
| `docs/runbooks/` | Deployment, recovery, maintenance procedures |

Keep login outside the protected admin route group's layout. Route group names such as `(admin)` do not alter the public URL; dynamic routes use `[id]` or `[slug]` consistently with their lookup field.

Do not make giant global `services/`, `types/`, or `helpers/` folders that mix unrelated domains. `lib/utils.ts` is only for genuinely shared, small pure helpers; do not turn it into a dumping ground. Add a focused named module when the responsibility is identifiable.

## 4. Dependency and import rules

Dependency direction:

```text
Route / Server Action / Route Handler
    -> Feature service or authorized query
        -> Feature repository / shared infrastructure
            -> Database or storage
```

- Keep business rules out of route files, components, and worker entry points.
- Shared components never import feature services or database modules.
- Client Components never import database, storage, secrets, or private authorization code.
- Mark server-only modules with `import 'server-only'`. That import throws outside the `react-server` export condition, so the worker, `scripts/`, and Vitest must each be configured to resolve it (for example `node --conditions=react-server` or the equivalent resolver setting). Verify each runtime in CI.
- Shared schemas/types must remain safe to import from their intended runtime.
- Cross-feature calls use explicit services/queries rather than another feature's repository internals.
- Avoid circular dependencies and broad wildcard re-exports.
- Prefer direct imports. Add a barrel file only when it defines a deliberate public boundary; never mix client-safe and server-only exports in one barrel.
- Use `@/` for cross-folder imports after configuring that alias; use short relative imports for nearby files. Avoid long `../../../` chains.
- Use `import type` for type-only imports.
- Let tooling enforce formatting/import conventions instead of manually debating them in every review.

## 5. Naming variables, functions, and types

| Category | Convention | Examples |
| --- | --- | --- |
| Variable/function | camelCase | `applicationCount`, `publishJob` |
| Boolean | Meaningful predicate | `isPublished`, `canDownload`, `hasApplications` |
| Type/interface/component | PascalCase, no `I` prefix | `PublishJobInput`, `JobSummary`, `StorageAdapter` |
| Schema value | camelCase + `Schema` | `publishJobSchema` |
| Module constant | UPPER_SNAKE_CASE for fixed configuration | `MAX_CV_SIZE_BYTES` |
| Local derived value | camelCase | `closingDateLabel` |
| Domain state | Consistent union/enum representation | `PUBLISHED`, `IN_REVIEW` |
| Event callback | `on` for prop, `handle` for local handler | `onSubmit`, `handleSubmit` |
| Async operation | Business verb, without redundant suffix | `submitApplication`, not `submitApplicationAsync` |

Use `Job` as the canonical code term for a recruitment requirement. Name collections plurally (`jobs`) and single records singularly (`job`). Use `jobId` for internal identity and `jobSlug` for public URL identity; do not interchange them.

Include units in names: `sizeBytes`, `timeoutMs`, `experienceYears`. Use `createdAt` and `publishedAt` for timestamps, with UTC storage. Avoid ambiguous abbreviations such as `usr`, `reqData`, or `tmpVal`; standard terms such as `id`, `url`, and `db` are acceptable.

Name functions after their domain effect. `publishJob` is clearer than `updateStatus`; `findPublishedJobBySlug` is clearer than `getData`. Adopt `find` for a nullable lookup and `require` for a lookup/check that fails when its condition is unmet.

## 6. Readability do's and don'ts

### Do

- Use early returns and straightforward branching.
- Keep each function focused on one responsibility.
- Place related code together and remove unused code.
- Explain non-obvious constraints and tradeoffs in comments.
- Use small explicit input/output contracts at module boundaries.
- Treat roughly 250 lines per file as a review prompt, not an automatic split requirement.
- Extract a function when it names a meaningful concept, isolates a rule, or removes real duplication.

### Don't

- Use nested ternaries, boolean tricks, or compressed expressions that require decoding.
- Split straightforward code into many one-line wrappers.
- Add generic repositories or base services merely to imitate an enterprise framework.
- Leave commented-out code, unexplained TODOs, debugging output, or dead feature flags.
- Perform unrelated refactors in a behavior change.
- Use comments to compensate for misleading names.

```ts
// Prefer an explicit rule over a dense expression.
export function canAcceptApplications(job: JobEligibility, now: Date): boolean {
  if (job.status !== 'PUBLISHED') return false;
  if (job.publishedAt === null || job.publishedAt > now) return false;
  if (job.closesAt !== null && job.closesAt <= now) return false;
  return true;
}
```

Examples illustrate conventions; they are not application code to copy without the surrounding contracts and tests.

## 7. TypeScript and validation

- Enable strict TypeScript checking. Fix the model instead of hiding errors with `any` or repeated assertions.
- Accept untrusted values as `unknown` and validate them before use.
- Use runtime validation for request bodies, forms, query strings, environment variables, and external responses.
- Keep server validation authoritative; client checks only improve feedback.
- Prefer inferred types for obvious local values and explicit contracts for exported business functions.
- Use discriminated unions for expected outcomes that callers must handle.
- Define shared types when multiple modules need the contract; keep one-use types next to their implementation.
- Do not use non-null assertions to bypass a missing lookup or unvalidated configuration.
- Do not invent duplicate domain state definitions in components, services, and tests. Reuse the canonical contract without leaking ORM-only code into browsers.

```ts
type PublishJobResult =
  | { ok: true; jobId: string }
  | { ok: false; code: 'NOT_FOUND' | 'REVISION_CONFLICT' | 'INVALID_STATE' };
```

## 8. Backend and database rules

### Do

- Authenticate and authorize private reads and mutations in the service/data-access boundary.
- Keep Server Actions/Route Handlers thin: parse input, call the service, translate its result.
- Enforce rules with database constraints as well as application validation.
- Use transactions for related writes, such as a job transition and its audit event.
- Recheck job eligibility during submission; coordinate concurrent closing through the shared locking policy.
- Allowlist fields in writes and select only required fields in reads.
- Bound filters, page sizes, query lengths, and expensive operations.
- Commit and review migrations; run the selected production migration workflow during deployment.
- Return public DTOs rather than whole ORM records.

### Don't

- Trust hidden fields, disabled buttons, client role values, or a protected layout as authorization.
- Spread request objects directly into database writes.
- Hold database transactions open during scanning, large uploads, or other long external work.
- Construct unsafe raw SQL from input. Prefer ORM queries; use parameterized SQL or Prisma TypedSQL for justified low-level operations. Row locking (`FOR UPDATE`, `SKIP LOCKED`) for job eligibility and task claiming is the documented case.
- Perform production resets or use schema-push shortcuts in place of reviewed migrations.
- Use a global soft-delete convention without defining uniqueness, retention, and lookup behavior.
- Fetch an application's own HTTP API from server code when a direct authorized service/query call is appropriate.

## 9. Local storage and environment portability

Business code uses a server-only `StorageAdapter`, not machine-specific filesystem calls. Keep its contract small: `put`, `open`, `delete`, `exists`, and `list` (enumerate keys with an adapter-controlled staging timestamp, required by orphan reconciliation). Never infer a file's age from filesystem birthtime, which some platforms do not support; a key with an unknown timestamp is ineligible for deletion. Add operations only when a real caller requires them. Scan approval is database state, so no `move` operation is needed.

```text
src/lib/server/
  storage.ts                  # Configured adapter exposed to callers
  storage/
    storage.types.ts          # Adapter contract
    filesystem-storage.ts     # Local/self-hosted filesystem implementation
```

Only add this subfolder when implementing storage. Keep filesystem path handling inside the adapter.

| Local development | UAT/production filesystem |
| --- | --- |
| `STORAGE_DRIVER=filesystem` | `STORAGE_DRIVER=filesystem` |
| `STORAGE_ROOT=<absolute path to repo>/var/uploads` | `STORAGE_ROOT=/data/uploads` |
| Private directory outside `public/` | Private persistent host/container volume |

- Store generated relative keys in the database, not absolute paths or public URLs.
- Reject unsafe keys and ensure resolved paths remain within the configured storage root.
- Use generated keys, independent of user-supplied filenames.
- Validate configuration at startup and verify required storage access. Reject a relative `STORAGE_ROOT`: relative paths resolve against each process's working directory, and the Next.js standalone server changes its own, so the web process and worker could use different directories.
- Exclude `var/uploads/`, quarantine files, and real CV fixtures from Git.
- Keep local, UAT, and production data isolated. Use synthetic data outside production.
- Serve CVs only through authorized endpoints after required scan checks.
- Changing configuration connects a location; it does not migrate files. A data move must preserve database/file references and include verification.
- Do not silently fall back to a temporary directory when deployment storage is unavailable.
- Do not add object-storage dependencies until that environment requires an adapter.

## 10. Error handling, asynchronous work, and logging

- Represent expected business failures explicitly; let unexpected failures reach a controlled error boundary with safe logging.
- Do not catch an exception only to return an empty list or report success.
- Include request/task IDs in operational logs, with enough safe context to investigate.
- Never log secrets, session tokens, CV contents, or complete applicant request bodies.
- Await required work. Use `Promise.all` only for independent operations whose failure behavior is understood.
- Never run dependent transactional mutations in parallel merely to shorten code.
- Use durable worker tasks for scans, reconciliation, and required retries; no untracked background promises after a response.
- Make task handlers idempotent because retries can execute work more than once.
- Condition task completion, failure, and lease renewal on the claim's ownership token so a stalled worker cannot overwrite a newer claim.
- Delete a staged file only after a confirmed rollback. If the commit outcome is ambiguous and a submission-key lookup does not prove the file is unreferenced, leave it for reconciliation.
- Distinguish a committed database write from failed cache invalidation or notification work.
- Apply explicit timeouts and bounded retries to transient operations.

## 11. React and route code

- Use Server Components by default; add `'use client'` only at a necessary interaction boundary.
- Keep components focused on composing and presenting feature state; business decisions belong in server services/policies.
- Use stable record IDs as list keys; avoid array indexes for mutable lists.
- Derive values during rendering when possible instead of duplicating them in state and effects.
- Do not use effects for work that belongs in an event handler or server operation.
- Keep URL-backed filters shareable and validate their values on the server.
- Do not cache private admin/application data in public caches or module-level mutable variables.
- Avoid adding a global state library for a form or a single route's temporary state.

### Component architecture: atomic design

Every piece of UI is built from small components, in five levels. Pages are assembled from templates and organisms; organisms from molecules and atoms. Build the smallest piece first and reuse it everywhere it fits.

| Level | Folder | What belongs there | Example |
| --- | --- | --- | --- |
| Atom | `src/components/atoms/` | One element with no smaller UI part. Styled from tokens, no layout opinions about its surroundings | `icon.tsx`, `logo.tsx`, `button-link.tsx`, `accent-text.tsx` |
| Molecule | `src/components/molecules/` | A few atoms doing one job together | `nav-links.tsx`, `info-row.tsx`, `floating-card.tsx`, `segmented-control.tsx` |
| Organism | `src/components/organisms/` | A complete, self-contained section of a page | `site-header.tsx`, `feature-card.tsx`, `home-hero.tsx` |
| Template | `src/components/templates/` | The frame of a page: where organisms sit, with no page content of its own | `marketing-shell.tsx` |
| Page | `src/app/**/page.tsx`, `layout.tsx` | A route: picks a template or organisms and passes them real content from `src/content/` or a feature query | `src/app/(marketing)/page.tsx` |

Import direction runs one way: a level imports only from the levels below it (atoms import nothing from `src/components/`; molecules import atoms; organisms import molecules and atoms; templates import any of those). ESLint enforces this in `eslint.config.mjs`, together with the rule that shared components never import features, server code or `src/content/`.

Components that know recruitment rules (a job editor, an application form) live in `src/features/<feature>/components/` and are built from the shared atoms, molecules and organisms.

#### Component do's and don'ts

| Do | Don't |
| --- | --- |
| Look for an existing atom or molecule before writing new markup | Copy a button, icon or card style into a second file |
| Pass content through props; keep copy in `src/content/` | Hard-code page copy, prices or contact details inside a shared component |
| Style with the design tokens in `src/app/globals.css` (`text-ink`, `bg-card`, `rounded-card`, `shadow-float`, `font-display`) | Write raw hex colours, pixel shadows or font names in a component |
| Keep `'use client'` on the smallest interactive piece (`segmented-control.tsx`, `mobile-menu.tsx`) | Mark a whole organism or page as a Client Component for one button |
| Pass server-rendered children into a client organism, as `home-hero.tsx` does with `segmented-tabs.tsx` | Move static content into a Client Component just to show or hide it |
| Give a component variants only when a real second use exists (`NavLinks` row and column) | Add props, variants or options "for later" |
| Extract a pure helper and unit-test it when a component has real logic (`next-tab-index.ts`) | Leave keyboard, parsing or branching logic untested inside JSX |
| Use real elements: `<button>`, `<a>`, `role="tablist"` with arrow keys, `aria-expanded` on toggles | Put `onClick` on a `<div>` or rely on hover alone |
| Hide decorative icons with `aria-hidden` and give the control its own accessible name | Use an emoji or an unlabeled icon as the only label |
| Name the file after the thing it shows (`feature-card.tsx`) | Add level suffixes or generic names (`card-organism.tsx`, `wrapper.tsx`, `common.tsx`) |
| Split a component when a part is reused or the file passes about 250 lines | Split straightforward markup into one-line wrapper components |

## 12. Testing conventions

- Name tests after observable behavior: `rejects applications after the closing time`.
- Cover important rules, authorization, retry safety, concurrency, and failure recovery.
- Use deterministic clocks and synthetic fixtures where time or personal data is involved.
- Test database constraints/transactions against a test PostgreSQL instance, not just mocked repositories.
- Keep test environments isolated and make cleanup target only test-owned resources.
- Mock external/infrastructure boundaries when useful; do not mock away the business rule under test.
- Avoid snapshots that merely freeze large component trees or tests that repeat implementation details.
- Do not add tests for trivial reversible edits merely to increase the test count.

## 13. Dependencies, configuration, and secrets

- Use one package manager and commit its lockfile.
- Pin the supported runtime and use reproducible CI installs.
- Review a dependency's need, compatibility, maintenance, and runtime impact before adding it.
- Centralize validated server configuration; do not scatter raw `process.env` reads through features.
- Keep real secrets out of source control, examples, logs, and client bundles.
- Treat public environment variables as public information; never place credentials in them.
- Provide safe examples in `.env.example` and document required deployment settings.
- Follow framework conventions for generated files instead of editing generated output.

## 14. Before submitting a change

- Are names understandable without opening every implementation?
- Does each file have a clear responsibility and belong to the right feature?
- Is new UI built from existing atoms and molecules, at the right atomic level, with copy passed in as props and colours from design tokens?
- Are imports acyclic and server/client boundaries intact?
- Are validation, authorization, and private DTOs correct?
- Do retries, concurrent edits, and dependency failures behave predictably?
- Are storage paths portable and uploads private?
- Have relevant checks passed: formatting, lint, type checking, production build, and risk-appropriate tests?
- Are migrations, configuration examples, and runbooks updated where needed?
- Do structural changes (folders, top-level files, import boundaries) have an entry in `docs/structure-changelog.md`, and do version changes update `docs/versions.md`?
- Does the diff avoid unrelated changes, temporary copies, secrets, and real applicant data?

If a rule needs an exception, document the concrete reason near the implementation or in an ADR. Do not create a second undocumented convention.
