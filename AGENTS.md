# Mandatory Coding-Agent Instructions

You are implementing WattWise PK. Read this file and the relevant docs before every task.

## Workflow
1. Inspect the existing repository before editing.
2. Read the roadmap task and linked specifications.
3. State your understanding, dependencies and a small implementation plan.
4. Implement only that task. Do not implement future phases.
5. Preserve working behavior; avoid unrelated refactors.
6. Add/update tests and run relevant checks.
7. Inspect the diff and update docs if contracts or behavior changed.
8. Report files changed, commands run, actual results, limitations and next task.

## Non-negotiable architecture
- Browser calls only the API Gateway.
- Gateway routes requests and verifies access tokens.
- Services independently enforce resource ownership.
- Each service owns its own MongoDB database. Never access another service's database.
- REST for synchronous communication; RabbitMQ for asynchronous events/report jobs.
- Energy Service is the only authoritative calculation engine.
- Cross-service data is exchanged through documented APIs and versioned snapshots.
- A service failure must produce a clear error, never fabricated data.
- Do not add microservices or infrastructure beyond the approved six-service MVP.

## Engineering rules
- TypeScript; validate all external input at service boundaries.
- Never trust ownerId/userId from client payloads.
- Never hardcode secrets or commit real `.env` files.
- Never log passwords, tokens or sensitive data.
- Keep business logic out of route/controller files.
- Keep energy calculations pure and deterministic.
- Make RabbitMQ consumers idempotent; use bounded retries and dead-letter handling.
- No fake buttons or pretend-success flows.
- UI must have loading, empty, error and success states where relevant.
- Persist floor-plan coordinates in metres/world units, never raw screen pixels.
- Do not change stack, service boundaries, formulas, security model or API contracts without raising a decision request.

## Definition of done
Acceptance criteria pass; relevant tests pass; typecheck/lint/build pass for affected packages; no unrelated changes; docs updated; implementation report is accurate. Never claim a test passed unless you ran it.
