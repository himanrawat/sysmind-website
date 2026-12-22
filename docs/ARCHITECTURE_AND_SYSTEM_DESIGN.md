# Sysmind — Application Architecture and System Design

Status: implementation blueprint. The project is scaffolded (section 17, step 2); toolchain and version decisions are recorded in [ADR 0001](./adr/0001-scaffold-toolchain-and-version-pins.md).
Scope: system architecture, data flow, service boundaries, code organization, and operations. Visual design and design-system decisions are outside this document.
Last reviewed: 22 December 2026.

## 1. Purpose and decision hierarchy

Build a self-hosted recruitment agency website with a custom admin panel. Administrators publish recruitment requirements; visitors browse published jobs and submit applications. Employers can enquire about hiring services.

Readability and maintainability take priority over clever abstractions, dependency count, or premature scalability. Prefer code a new developer can follow from the route to the database without searching through unrelated folders.

Decision order:

1. Correct business behavior and protection of applicant data.
2. Readable code, explicit ownership, and predictable conventions.
3. Explicit system boundaries and consistent data contracts.
4. Operational reliability and measurable performance.
5. Additional flexibility only when a concrete requirement justifies it.

This document distinguishes confirmed constraints from proposed implementation defaults. Proposed defaults can change through a short architectural decision record (ADR). External guidance informs the decisions; it does not prescribe this project's exact folder layout.

## 2. Scope and constraints

### Confirmed

- Self-host the application, database, and file storage.
- Build a custom admin panel for recruitment requirements.
- Display published requirements on the public website.
- Do not introduce a CMS, Payload, Resend, or Caddy.
- Prioritize readable, maintainable code across the entire application.

### Proposed first-release scope

- Public marketing pages: home, about, services, industries, employers, contact, privacy, and accessibility information.
- Job search, job detail pages, and job-specific applications.
- Employer enquiries and contact enquiries.
- Admin login, job management, application review, enquiry management, and audit history.
- No candidate registration, employer accounts, ATS integration, automated matching, or email delivery in the first release.
- Marketing copy lives in version-controlled content modules; jobs and operational records live in PostgreSQL.

CV collection, application review, and enquiry handling are proposed based on the recruitment use case. Confirm these workflows before implementing their screens. No email service is required for this architecture.

## 3. Technology decisions

| Area | Choice | Reason |
| --- | --- | --- |
| Application | Next.js App Router and React | Public rendering, admin UI, and server endpoints in one codebase |
| Language | TypeScript with strict checking | Explicit contracts and safer refactoring |
| Database | Self-hosted PostgreSQL | Relational integrity, transactions, and useful indexing |
| Data access | Prisma ORM | Typed queries and committed schema migrations |
| Validation | Zod | Runtime validation of untrusted input and environment configuration |
| Authentication | Maintained Next.js-compatible library, selected before implementation | Avoid custom password, session, and MFA infrastructure |
| Storage | Private filesystem volume through a small storage adapter | Simple single-host operations and a future migration path |
| Deployment | Docker Compose | Reproducible application and database services |
| Tests | Vitest, React Testing Library where useful, Playwright | Business-rule, integration, and browser coverage |
| Tooling | ESLint, Prettier, one package manager and lockfile | Consistent automated checks |

Pin a supported stable set of compatible versions when scaffolding. Use a supported Node.js LTS release. Commit the lockfile and use frozen installs in CI. Do not assume every dependency's newest major version is compatible with the others.

Do not add a separate Express API, microservices, Redis, a global client store, or a monorepo without an observed requirement. A small maintenance worker is allowed for durable background work; it shares the same codebase and business rules.

## 4. System shape and ownership

```mermaid
flowchart TD
  Visitor[Public visitor] --> Web[Next.js public routes]
  Admin[Authenticated administrator] --> Dashboard[Next.js admin routes]
  Web --> Features[Feature services and authorization policies]
  Dashboard --> Features
  Features --> Database[(PostgreSQL)]
  Features --> Storage[Private storage adapter]
  Worker[Maintenance worker] --> Features
  Storage --> Files[(Persistent CV volume)]
```

HTTPS termination and ingress are responsibilities of the hosting environment. The specific implementation remains undecided; Caddy is excluded. Production must supply HTTPS, request-size limits, and connection protection before traffic reaches the application. Next.js recommends a reverse proxy for self-hosting [S3].

### Request flow

1. A route, Server Action, or Route Handler receives input.
2. The boundary parses input and obtains the current identity when required.
3. A feature service enforces authorization and business rules.
4. A focused query or repository function accesses PostgreSQL or storage.
5. The service returns an explicit result or a safe DTO.
6. The boundary translates the result to page state, redirects, or an HTTP response.

Use Server Components by default. Add Client Components only for interaction, browser APIs, or client state. Fetch server-rendered data directly through server modules rather than calling the application's own HTTP endpoints. Keep Server Actions and Route Handlers thin [S1, S2].

## 5. Repository structure

The tree is a target layout, not a requirement to create empty folders. Add files when their responsibility exists.

```text
src/
  app/
    (marketing)/
      page.tsx
      about/page.tsx
      services/page.tsx
      industries/page.tsx
      employers/page.tsx
      contact/page.tsx
      privacy/page.tsx
      jobs/page.tsx
      jobs/[slug]/page.tsx
      jobs/[slug]/apply/page.tsx
      layout.tsx
    (auth)/
      admin/login/page.tsx
    (admin)/
      admin/
        layout.tsx
        page.tsx
        jobs/page.tsx
        jobs/new/page.tsx
        jobs/[id]/edit/page.tsx
        applications/page.tsx
        applications/[id]/page.tsx
        enquiries/page.tsx
    api/
      applications/route.ts
      admin/documents/[id]/route.ts
      health/live/route.ts
      health/ready/route.ts
    layout.tsx
    error.tsx
    not-found.tsx
    robots.ts
    sitemap.ts
  features/
    jobs/
      components/
        job-card.tsx
        job-filters.tsx
        job-editor.tsx
      server/
        job.queries.ts
        job.service.ts
        job.service.test.ts
        job.repository.ts
        job.policy.ts
      actions.ts
      job.schema.ts
      job.types.ts
    applications/
    enquiries/
    auth/
    audit/
  components/                 # Shared UI, built with atomic design
    atoms/                    # Icon, logo, button link, input, accent text
    molecules/                # Nav links, info row, field, segmented control
    organisms/                # Site header, feature card, home hero, job list
    templates/                # Marketing shell, admin shell
  content/                    # Version-controlled marketing content
  lib/
    server/
      db.ts
      env.ts
      logger.ts
      storage.ts
    utils.ts                  # Only small, genuinely shared pure helpers
  workers/
    maintenance.ts
prisma/
  schema.prisma
  migrations/
public/
  brand/                      # Public static assets only; never candidate files
tests/
  integration/
  e2e/
  fixtures/                   # Synthetic data only
docs/
  adr/
  runbooks/
scripts/
Dockerfile
compose.yaml
.env.example
docs/ARCHITECTURE_AND_SYSTEM_DESIGN.md
```

Route groups do not change URLs. The protected admin layout must not wrap the login route. Authentication callback routes follow the selected library's conventions [S1].

### Dependency boundaries

- `app` composes features and shared components; it does not contain reusable business rules.
- Features may import shared UI and infrastructure. Shared UI never imports features, database code or `content/`; it receives data through props.
- Shared UI follows atomic design: atoms, molecules, organisms and templates, with pages in `app/`. Each level imports only from the levels below it. ESLint enforces the direction; [CODING_CONVENTIONS.md section 11](./CODING_CONVENTIONS.md) has the rules.
- Design tokens (colours, fonts, radii, shadows) live once in `src/app/globals.css` and reach components as Tailwind utilities.
- Browser-compatible schemas and types must not import server modules.
- Every database, storage, authorization, and secret-bearing module uses `server-only` protection. The `server-only` package throws on import unless resolved with the `react-server` export condition; Next.js handles this marker through its server/client compilation rules. The worker, operational scripts, and Vitest import the same modules outside Next.js, so each of those runtimes must be configured explicitly (for example `node --conditions=react-server`, or the equivalent bundler/test resolver setting) and verified in CI.
- Cross-feature access goes through a named service or query; avoid importing another feature's repository internals.
- Keep dependency direction acyclic. Enforce restricted imports with ESLint where practical.
- Do not create generic base repositories, a dependency injection framework, or pass-through wrappers without a concrete benefit.
- Repositories own database statements; services own business decisions and transactions. A read-only query may return a safe DTO directly. Avoid adding layers that only rename a function.

## 6. Readability and maintenance rules

- Use descriptive domain names: `publishJob`, `closeJob`, `submitApplication`, `requireAdmin`. Avoid names such as `processData` or `handleStuff`.
- Use `Job` in code and “Requirements” where useful in admin copy; define the vocabulary once and keep it consistent.
- Use kebab-case filenames, PascalCase React components/types, and camelCase functions/variables.
- Prefer named exports; use default exports where Next.js conventions require them.
- Keep files focused on one responsibility. Treat roughly 250 lines as a review prompt, not a mandatory splitting rule.
- Use early returns, explicit conditionals, and small functions. Avoid nested ternaries and speculative generic utilities.
- Keep related code together. Extract shared components when behavior is stable and reuse is real.
- Use strict TypeScript; avoid `any`, unexplained assertions, and silent non-null assumptions. Parse external values from `unknown`.
- Use string literal unions or domain enums for finite states. Do not scatter status strings through components.
- Comments explain a constraint or reason. Names and types explain what the code does.
- Keep public DTOs separate from database models. Never pass full ORM records to Client Components.
- Return typed expected failures; throw unexpected failures. Never swallow errors or return success after a failed write.
- Prefer explicit field allowlists over spreading request data into database writes.
- Use URL parameters for shareable filters and sorting; local state for transient interaction. Add shared client state only when required.
- Document meaningful architectural changes in `docs/adr/` with context, decision, alternatives, and consequences.

## 7. Data model and business rules

### Core records

| Record | Essential fields and constraints |
| --- | --- |
| AdminUser | ID, unique normalized email, active flag, role, timestamps; credential/session fields owned by auth library |
| Job | ID, unique stable slug, title, public reference, description, location, workplace type, employment type, experience range, optional salary range/currency/period, status, publishedAt, closesAt, revision, createdBy, timestamps |
| Application | ID, unique public reference, jobId, name, email, normalized email, optional phone/message, status, submission key, privacy notice version, submittedAt |
| Document | ID, storage key, original filename, validated media type, byte size, scan status, applicationId, timestamps |
| ApplicationNote | ID, applicationId, authorId, note, timestamps; private to authorized staff |
| Enquiry | ID, kind, contact fields, company where relevant, message, status, timestamps |
| AuditEvent | ID, actorId where available, action, entity type/ID, safe change summary, request ID, timestamp |
| MaintenanceTask | Durable scan/cleanup task metadata, state, attempts, next attempt time; only when asynchronous processing is implemented |

Use foreign keys, database constraints, UTC timestamps, bounded text fields, and indexes that support actual queries. Store money as integer minor units or a suitable exact decimal, never floating point. Keep currency and pay period explicit. Do not store CV binary content in ordinary application rows.

Initial indexes: unique job slug, job status/publication ordering, application job/date, application status/date, unique submission key, and audit entity/date. Add search indexes after profiling realistic data. Use deterministic pagination with a stable tie-breaker.

### Job lifecycle

```text
DRAFT -> PUBLISHED -> CLOSED -> ARCHIVED
             ^          |
             +----------+  Explicit reopen after validation
```

- Publishing validates required fields and records the actor and publication time.
- Public visibility requires `status = PUBLISHED`, publication time reached, and closing time not reached.
- Enforce that predicate in public reads and submission transactions; do not rely on a scheduled task running on time.
- Closing blocks applications immediately. Existing applications remain reviewable.
- Archived jobs cannot accept applications. Reopening requires an explicit action and a valid closing date.
- Keep public slugs stable. Add redirects if a URL must change.
- Use a revision check for concurrent admin edits and explain conflicts instead of silently overwriting changes.
- Admin previews use authenticated, uncached reads and never enter public caches or sitemaps.

### Applications

- Proposed states: `NEW`, `IN_REVIEW`, `SHORTLISTED`, `REJECTED`, `HIRED`, `WITHDRAWN`.
- One shared transition policy validates changes and writes an audit event.
- Use a unique submission key to make network retries safe. Reusing a key with different payloads returns a conflict.
- Do not equate matching email addresses with retry detection. Whether candidates may reapply is a separate business decision.
- Recheck job eligibility within the submission transaction and coordinate with closing updates so simultaneous close/apply requests follow a documented ordering.
- Confirm receipt only after application metadata is durably stored. Show a reference on screen; do not imply that an email was sent.
- Never expose candidate data through public references or predictable unauthenticated lookup routes.

## 8. Server boundaries, validation, and caching

- Zod schemas validate request bodies, query parameters, form values, and environment variables. Client validation improves UX; the server remains authoritative.
- Authorize mutations and private reads at the service/data-access boundary, even if the route already checks the session [S2].
- Use Server Actions for suitable internal forms and Route Handlers for multipart uploads, downloads, and externally callable endpoints. Both call the same feature services.
- For HTTP endpoints, use consistent failure bodies: `code`, safe `message`, optional `fieldErrors`, and `requestId`. Never expose stack traces.
- Distinguish validation, authentication, authorization, not-found, conflict, rate-limit, and unexpected failures.
- Paginate lists and allowlist filters/sort keys; bound page sizes and search lengths.
- Public marketing pages may be prerendered. Cache public job data explicitly and invalidate affected lists/details after committed changes.
- Time-based expiry needs request-time freshness checks. A revalidation interval bounded by the closing time is not sufficient on its own: Next.js serves stale content while it regenerates and keeps it if regeneration fails, so a closed job could still appear open with active `JobPosting` markup. Mutation invalidation alone is also insufficient.
- Never put sessions, applications, private previews, or admin responses in shared caches. Serve document responses with private/no-store caching.
- Database commits are authoritative. If revalidation fails, log/retry it; do not report that the saved job failed to save.

## 9. Authentication, uploads, and privacy

### Admin access

- Select a maintained auth library that supports the intended self-hosted runtime, revocable sessions, secure cookies, and MFA.
- Provision the initial admin through a controlled CLI or deployment process. No public admin registration or default password.
- Use individual accounts, server-side authorization, login throttling, session expiry, logout revocation, and audited account changes.
- Cookies use appropriate Secure, HttpOnly, and SameSite settings. Preserve framework/library CSRF and origin protections.
- Account recovery must work without an email service, using a documented identity-verified operator procedure or recovery codes supported by the library.
- Add permission granularity only when staff responsibilities require it; do not implement a role framework speculatively.

### CV storage pipeline

1. Bound request size and apply abuse controls before expensive processing.
2. Stream uploads to a quarantine location; avoid buffering arbitrary files in process memory. `request.formData()` reads the whole body into memory, so the upload Route Handler needs a reviewed streaming multipart parser, selected before implementation.
3. Allow only required formats. Proposed initial limit: PDF, maximum 5 MiB, configurable in one place and reflected in UI copy.
4. Check extension, detected content, and parser validity. MIME headers and signatures alone do not prove safety.
5. Generate the storage key on the server; never build a path from a submitted filename.
6. Store metadata and an application record durably; enqueue scanning durably when asynchronous.
7. Keep files unavailable until a maintained scanner approves them. Approval is recorded as the document's scan state in the database; the storage key does not move. Scanner failure leaves the file quarantined and triggers retries/visibility for staff.
8. Download through an authorized endpoint with safe attachment headers, `nosniff`, and no public caching. Avoid inline untrusted previews in the first release.
9. Reconcile orphaned quarantine/files and missing database references through a retryable maintenance task. Reconciliation enumerates stored keys through the storage adapter and deletes an unreferenced file only when it is older than the enforced maximum submission lifetime (see section 11), because an in-flight submission's uncommitted row is invisible to the cleanup transaction.

Database and filesystem writes are not one atomic transaction. Define compensation and reconciliation rather than claiming all-or-nothing behavior across both. Use least-privilege filesystem permissions and keep uploads outside `public/` [S4].

### Data handling

- Collect only recruitment-relevant fields. Do not request identity documents or sensitive demographic information by default.
- Explain the purpose and retention of applicant data in a versioned privacy notice. Record acknowledgement separately from any optional future talent-pool permission.
- Define retention and deletion rules before launch; they depend on operating jurisdictions and business requirements. This document does not select a legal basis or statutory retention period.
- Deletion includes documents and notes, with backup expiry documented. Audit logs must avoid retaining deleted personal content.
- Do not log CV content, credentials, session tokens, or full application bodies. Keep operational logs and access limited.

## 10. Deployment topology and capacity

Start with a modular monolith on one host: one Next.js process/container, PostgreSQL on private networking, a private persistent file volume, and a maintenance worker when background processing is required. The worker uses the same application modules and database; it is a separate process so scanning and cleanup do not block web requests.

| Boundary | Responsibility | Failure behavior |
| --- | --- | --- |
| Hosting ingress | HTTPS, connection/request limits, forwarding | Reject invalid or oversized traffic before application processing |
| Web application | Rendering, request validation, authorization, business operations | Return controlled failures and a request ID |
| PostgreSQL | Authoritative records, constraints, transactions, task state | Fail writes clearly; never acknowledge an uncommitted operation |
| Private filesystem | Quarantined and approved documents | Mark unavailable documents explicitly; reconcile partial writes |
| Maintenance worker | Scanning, expiry maintenance, retention, reconciliation | Retry durable tasks with bounded attempts and alert on exhaustion |

Do not estimate server capacity without workload assumptions. Before deployment, record expected concurrent users, jobs, applications per day, upload sizes, retention period, and backup volume. Load-test representative read/write/upload traffic and monitor database connections, response latency, memory, CPU, and disk headroom.

Single-host deployment has a shared failure domain and planned downtime risk. Backups enable recovery, not high availability. If requirements grow, move PostgreSQL and storage to separate self-hosted services before introducing application replicas. Multiple web instances require shared sessions, rate limits, storage, and coordinated cache invalidation; process-local state must not become authoritative.

## 11. Critical operation sequences and consistency

### Publish or close a requirement

1. Authenticate the admin and authorize the operation.
2. Validate input and the expected record revision.
3. In one database transaction, update the job, append its audit event, and, when public job caching is enabled, record a durable cache-invalidation task. Recording the task inside the transaction means a crash after commit cannot lose the invalidation.
4. After commit, request public cache invalidation and mark the task complete.
5. The worker retries incomplete invalidation tasks. It runs outside Next.js and cannot call `revalidatePath`/`revalidateTag` directly, so it calls an authenticated internal endpoint in the web process that performs the invalidation. Request-time eligibility checks still enforce expiry and application acceptance.

For the initial release, favor uncached job eligibility reads over complex cache coordination. Add public read caching only with a defined freshness bound. Application submission always checks the authoritative database regardless of what a cached page displays.

### Submit an application with a CV

1. Validate bounded metadata and upload constraints; stage the file under a generated quarantine key.
2. Start a database transaction and resolve the unique submission key first. A completed matching request returns its existing reference, even if the job has since closed; a conflicting payload is rejected.
3. For a new submission only, lock the relevant job row, then recheck the submission key (a concurrent identical request may have committed while this one waited for the lock) and recheck that the job accepts applications. Closing a job uses the same locking protocol. If the insert still hits the submission-key uniqueness constraint, roll back and resolve the committed result: return the matching reference or reject a conflicting payload.
4. Persist the application, document metadata, and scan task together, then commit.
5. Return the durable application reference. A pending scan does not imply a failed application.
6. A worker scans the quarantined file and records the outcome. Downloads require an approved scan state.
7. Delete the staged file only after a confirmed rollback. If the commit outcome is unknown (for example, the connection dropped during commit), look up the submission key; if that lookup also fails, leave the file for reconciliation rather than deleting a CV that may be referenced.

A retry may produce an extra staged file before discovering an existing application; remove that unused file. Idempotency covers the durable application result, not a promise that every intermediate file operation executes once.

Enforce a hard maximum submission lifetime, from staging the file through the last possible commit, including transaction and lock waits. A submission that exceeds it must abort rather than commit. Orphan reconciliation uses a minimum file age greater than this lifetime, so it never deletes a file that a submission can still commit.

Prisma's model API has no row-locking clauses, so the job-row lock above and the task claim below are the sanctioned uses of parameterized raw SQL or TypedSQL.

### Worker execution

Use a PostgreSQL-backed task table initially. Claim due tasks transactionally, using row locking such as `FOR UPDATE SKIP LOCKED`, and track a lease expiry so a crashed worker does not strand work. Row locks end when the claim transaction commits, so each claim also records an ownership token, such as a claim ID or incremented attempt number. Completion, failure, and lease renewal update the task only when that token still matches; a stalled worker resuming after its lease was reclaimed must not overwrite the new owner's state. Execute tasks at least once and make handlers idempotent. Retry transient failures with bounded exponential backoff and jitter; preserve exhausted tasks for operator review.

Keep external scanning and long filesystem operations outside database transactions. Use short transactions to claim work and record results. Set explicit processing timeouts and support graceful shutdown. Do not add a separate message broker until throughput or isolation requirements justify it.

## 12. Service contracts and failure policy

| Operation | Caller | Authorization and result |
| --- | --- | --- |
| List public jobs | Public route | Published/eligible fields only; bounded filters and pagination |
| Read public job | Public route | Safe public DTO or unavailable/closed result |
| Create/update/publish/close job | Admin action | Active admin; validated transition; revision conflict detection |
| Submit application | Public multipart endpoint | Rate-limited; job eligibility; idempotent durable result |
| List/read applications | Admin query | Active admin; private DTO; no shared caching |
| Download document | Admin endpoint | Record-level authorization plus approved scan state |
| Change application status | Admin action | Valid transition plus audit event in the same transaction |

Use HTTP semantics consistently for Route Handlers: 400 for malformed input, 401 for missing authentication, 403 for denied access, 404 for unavailable resources, 409 for state/revision conflicts, 413 for oversized requests, 415 for unsupported media, 422 for field validation where distinguished, 429 for throttling, and 500/503 for unexpected/unavailable dependencies. Do not leak whether a private record exists through inconsistent unauthorized responses.

Set explicit timeouts and request bounds. Retry only operations known to be safe or protected by idempotency; do not blindly retry a database write after an ambiguous network failure. Return a request ID so operators can locate safe diagnostic details in logs.

## 13. Observability and reliability criteria

Capture structured events for request failures, authorization denials, publishing changes, upload/scan failures, task retries, and backup outcomes. Keep audit history distinct from operational logs and exclude personal document contents from both.

Track request rate, error rate, latency percentiles, database connection usage, slow queries, task age/retry counts, file growth, free disk, and the age of the last verified backup. Define alert thresholds after staging measurements. Health checks must be fast and bounded; liveness checks process health, while readiness checks required dependencies without exposing internal details.

The initial launch does not promise an availability SLA. Establish availability and latency objectives from the agency's operating needs, then verify recovery and capacity through drills. Document who responds to an alert and how service is restored.

## 14. SEO and performance

- Render indexable public content on the server. Give job pages stable canonical URLs, unique titles, and useful descriptions.
- Generate sitemap and robots rules; enforce actual authorization for private routes. `noindex` and robots rules are not access control.
- Emit `JobPosting` JSON-LD only on eligible individual job detail pages, matching visible and truthful content. Do not invent a hiring organization or salary for markup [S5].
- Closed/expired pages show their status and remove active job markup, or use an appropriate removal response. Keep sitemap and expiry behavior consistent.
- Google Indexing API integration is optional later; structured data does not guarantee enhanced placement [S5].
- Keep client-side JavaScript scoped to components that need it and measure public-route rendering and asset-delivery costs.
- Proposed field performance targets at the 75th percentile: LCP <= 2.5s, INP <= 200ms, CLS <= 0.1 [S8]. Measure representative mobile journeys and revisit budgets with real data.
- Avoid N+1 queries and unnecessary joins; select necessary fields. Start with PostgreSQL-backed search and pagination rather than a separate search service.

## 15. Testing and delivery standards

### Risk-based test coverage

- Unit tests: lifecycle transitions, publishing validation, expiry predicates, normalization, permission decisions, and idempotency rules.
- Integration tests with real PostgreSQL: transactions, constraints, concurrent close/apply behavior, filtering, and private data access.
- Storage integration tests: quarantine, failed scan, unauthorized download, cleanup, and partial-write recovery using temporary directories.
- Browser tests: admin login, draft/publish/close journey, public job search, valid/invalid application, safe retry, and authorization failures.

Do not chase coverage percentages or snapshot entire pages. Test observable behavior and failure paths. Do not add tests that only mirror framework behavior or trivial presentation changes.

### Pull request gate

1. Format check, ESLint, and TypeScript pass.
2. Relevant unit/integration tests and core browser smoke tests pass.
3. Production build succeeds with the pinned runtime.
4. Schema changes include reviewed migration files and compatibility notes.
5. Changes to system boundaries include failure-path, authorization, and operational-impact review.
6. No secrets, personal applicant data, debug output, or unexpected dependencies enter the diff.

Keep pull requests focused. Describe the resulting behavior, meaningful tradeoffs, and verification. Update this document or an ADR when boundaries or operating assumptions change.

## 16. Self-hosted operations

- Build immutable images and run the application as a non-root user. Keep persistent data outside the image/container writable layer.
- Use private service networking for PostgreSQL. Expose only required ingress endpoints.
- Validate configuration at startup; maintain a safe `.env.example`. Separate development, staging, and production secrets and data.
- Run reviewed Prisma migrations as one controlled deployment step. For the selected Prisma version, use the supported production migration command; `migrate deploy` is documented for the established Prisma ORM migration workflow [S6]. Never use development reset/schema-push commands in production.
- Use backward-compatible expand/contract changes when the old application may run against the new schema. Database rollback requires a separate recovery plan from application rollback.
- Provide lightweight liveness and readiness checks without revealing credentials, topology, or private data.
- Use structured logs with request IDs, error monitoring, uptime checks, and disk/database/storage alerts. Staff should see failed scan and cleanup tasks.
- Execute scans, retention cleanup, and reconciliation through durable, retryable tasks. Do not launch untracked background promises from request handlers.
- Keep a backup copy on a separate controlled machine/location. Back up database and file volumes and reconcile their recovery points [S7].
- Proposed initial objectives: <= 24 hours of data loss (RPO), <= 4 hours to restore service (RTO). These are planning targets, not promises; validate through a restore drill and adjust to business needs.
- Test restoration before launch and periodically afterward. Include keys/configuration required for recovery in the operator plan without storing secrets in Git.
- Document deployment, rollback, admin recovery, backup/restore, disk-full response, scanner outage, and data-deletion procedures in runbooks.

## 17. Implementation order and readiness checklist

1. Confirm workflows, auth library, hosting ingress, workload assumptions, and retention requirements.
2. Scaffold the pinned stack, strict tooling, environment validation, directory boundaries, and CI.
3. Establish service contracts, database constraints, authorization boundaries, and deployment configuration.
4. Add authentication, job schema, lifecycle services, audit events, and admin publishing.
5. Add public job queries, filters, details, cache invalidation, and expiry handling.
6. Add applications/private uploads and enquiries if confirmed, including failure recovery and abuse limits.
7. Complete SEO, capacity and failure-path checks, staging rehearsal, and restore drill.

Before launch, the team must be able to demonstrate that drafts remain private, expired jobs reject applications, public responses contain no candidate data, files survive redeployment, unauthorized downloads fail, retrying a request is safe, and backups can restore a working system.

### Decisions still needed

| Decision | Why it matters |
| --- | --- |
| Application and enquiry scope | Determines first-release entities, forms, and admin screens |
| Auth library and MFA/recovery method | Must fit self-hosting without mandatory email delivery |
| Existing hosting ingress and HTTPS | Required for a safe public deployment; Caddy excluded |
| File formats, size limits, and scanner | Determines candidate experience and upload operations |
| Operating jurisdictions and retention | Determines privacy notices and deletion policy |
| Expected traffic, storage, and recovery needs | Determines server sizing, backups, and performance budgets |

## 18. Source references

Official references checked on 22 December 2026. The exact module structure, workflow states, and operational targets above are project decisions rather than externally mandated standards.

- [S1 — Next.js project structure](https://nextjs.org/docs/app/getting-started/project-structure)
- [S2 — Next.js data security](https://nextjs.org/docs/app/guides/data-security) and [authentication](https://nextjs.org/docs/app/guides/authentication)
- [S3 — Next.js self-hosting](https://nextjs.org/docs/app/guides/self-hosting)
- [S4 — OWASP file upload guidance](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html)
- [S5 — Google JobPosting structured data](https://developers.google.com/search/docs/appearance/structured-data/job-posting)
- [S6 — Prisma production migration deployment](https://www.prisma.io/docs/cli/v7/migrate/deploy)
- [S7 — PostgreSQL backup and restore](https://www.postgresql.org/docs/current/backup.html)
- [S8 — Web Vitals](https://web.dev/articles/vitals)
