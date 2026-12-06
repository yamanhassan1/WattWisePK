# ADR-0002 — Technical Readiness Decisions (Pre-Implementation)

- **Status:** Proposed — pending final owner approval before implementation
- **Date:** 2026-12-02
- **Extends / revises:** `docs/architecture/ARCHITECTURE_DECISIONS.md`

## Context

The pre-implementation architecture review is complete and its report was accepted conditionally. Before any implementation, ten preparatory items had to be resolved.

## Decisions

### D1 — Scenario API design (resolved)

Adopt a fully project-scoped REST hierarchy under the Gateway (`/api/v1`):

- `POST /api/v1/projects/:projectId/scenarios`
- `GET /api/v1/projects/:projectId/scenarios`
- `GET /api/v1/projects/:projectId/scenarios/:scenarioId`
- `PATCH /api/v1/projects/:projectId/scenarios/:scenarioId`
- `DELETE /api/v1/projects/:projectId/scenarios/:scenarioId`
- `POST /api/v1/projects/:projectId/scenarios/:scenarioId/compare`

Energy vs. Scenario responsibility clarified:

- **Energy Service:** owns calculation of a single explicit appliance snapshot — `POST /energy/calculate`, `POST /energy/aggregate`. The previous `/energy/compare` endpoint is retired; comparison is not an Energy concern.
- **Scenario Service:** owns baseline/alternative snapshot resources and orchestrates comparison by requesting calculations from the Energy Service for both snapshots, then computes deltas and percentage change.

### D2 — RabbitMQ topology (resolved)

- Exchange: `wattwise.events` (type `direct`)
- Routing key: `report.requested.v1`
- Queue: `reports.generate.v1` (durable; dead-letter: `reports.generate.dlq`)
- Binding: `wattwise.events` → `reports.generate.v1` on `report.requested.v1`
- Retry: bounded retries with exponential backoff; final failure moves message to DLQ
- Delivery guarantees: publisher confirms, durable exchange/queue, persistent messages, idempotent consumers (key: `reportId` + input snapshot hash)

### D3 — Centralized error-code registry (resolved)

- Introduced: `docs/api/ERROR_CODES.md`
- Normalized error envelope retained: `{ error: { code, message, details, requestId } }`

### D4 — Environment-variable specification (resolved)

- Introduced: `docs/engineering/ENVIRONMENT_VARIABLES.md`
- Covers Gateway and all six services; defines per-service MongoDB database names.

### D5 — Authentication and internal service authentication (resolved)

- Short-lived access tokens; refresh-token rotation with reuse detection; logout revocation; session revocation.
- Internal service-to-service calls authenticated via Gateway-issued service tokens.

### D6 — Report storage and download security (resolved)

- Storage abstraction; local filesystem storage initially; owner-protected downloads; completed-status enforcement; path traversal protection; sanitized report filenames.

### D7 — Rate limits, timeouts, CORS, security headers (resolved — initial values pending owner finalization)

- Initial values specified in `docs/engineering/SECURITY_TESTING_OPERATIONS.md`.

### D8 — Billing period (resolved)

- `periodDays` defaults to `30`; monthly analysis uses the 30-day default unless changed by owner decision.

### D9 — Monorepo and toolchain (resolved — initial values pending owner finalization)

- npm workspaces; `apps/web`, `apps/gateway`, `services/*`, `packages/shared-types`.
- Node.js 24 LTS, TypeScript 5.x, npm 12.2.0, React 19, Vite, Express, MongoDB/Mongoose, RabbitMQ.

## Consequences

- Implementation may proceed once the owner grants final approval.
- Any change to D1–D9 requires a new decision record.

## Compliance

Aligned with `AGENTS.md` workflow and non-negotiable architecture; no stack, formula, security model or API contract changes introduced beyond the resolved preparatory decisions.
