# Build Roadmap — Execute Sequentially

Each checkbox is a separate vibe-coding task. Do not ask the agent to implement an entire phase in one prompt.

## Phase 0 — Documentation/repository
- [x] P0.1 Create repository and default branch.
- [ ] P0.2 Add docs pack and AGENTS.md.
- [ ] P0.3 Pin Node version and package manager.
- [ ] P0.4 Add root lint/typecheck/test/build scripts.
Gate: repo conventions and agent instructions are clear.

## Phase 1 — Monorepo skeleton
- [ ] P1.1 Create apps/web (React + TS + Vite).
- [ ] P1.2 Create apps/gateway (Express + TS).
- [ ] P1.3 Create Auth, Project, Appliance, Energy, Scenario, Report skeletons.
- [ ] P1.4 Add shared-types package for contracts only.
- [ ] P1.5 Add health endpoints to all services.
- [ ] P1.6 Add request IDs, structured logs and standard error envelope.
- [ ] P1.7 Add environment validation.
Gate: all packages start and health endpoints respond.

## Phase 2 — Infrastructure/Gateway
- [ ] P2.1 Docker Compose MongoDB and RabbitMQ.
- [ ] P2.2 Configure separate service databases.
- [ ] P2.3 Add volumes and health checks.
- [ ] P2.4 Gateway routing to all services.
- [ ] P2.5 CORS, security headers and rate limits.
- [ ] P2.6 Internal timeouts and dependency error handling.
Gate: Gateway reaches services; failures are explicit.

## Phase 3 — Authentication
- [ ] P3.1 User/session schemas and indexes.
- [ ] P3.2 Registration and password hashing.
- [ ] P3.3 Login/access token.
- [ ] P3.4 Refresh rotation/revocation and logout.
- [ ] P3.5 Gateway token verification.
- [ ] P3.6 Service ownership enforcement.
- [ ] P3.7 Auth/authorization tests.
Gate: protected routes work; cross-user access is denied.

## Phase 4 — Project/rooms
- [ ] P4.1 Project schema/indexes.
- [ ] P4.2 Project create/list/get.
- [ ] P4.3 Project rename/delete.
- [ ] P4.4 Room schema/validation.
- [ ] P4.5 Room CRUD.
- [ ] P4.6 Layout save/retrieve.
- [ ] P4.7 Persistence/ownership tests.
Gate: user creates project/rooms and reloads same layout.

## Phase 5 — Frontend foundation
- [ ] P5.1 Tailwind and shadcn/ui setup.
- [ ] P5.2 Design tokens/component conventions.
- [ ] P5.3 React Router and protected routes.
- [ ] P5.4 Typed API client and error handling.
- [ ] P5.5 Zustand state boundaries.
- [ ] P5.6 Responsive app shell/sidebar.
- [ ] P5.7 Login/register forms with RHF + Zod.
- [ ] P5.8 Project list/create/open UI.
- [ ] P5.9 Loading/empty/error/success states.
Gate: authenticated user creates and opens project.

## Phase 6 — Konva floor-plan editor
- [ ] P6.1 Geometry types and coordinate convention.
- [ ] P6.2 World/screen transform utilities.
- [ ] P6.3 Unit tests for transforms.
- [ ] P6.4 Konva stage and grid.
- [ ] P6.5 Room rectangle creation.
- [ ] P6.6 Selection and properties panel.
- [ ] P6.7 Room movement.
- [ ] P6.8 Resize with minimum dimensions.
- [ ] P6.9 Zoom/pan/fit-to-view.
- [ ] P6.10 Labels.
- [ ] P6.11 Save layout through Project API.
- [ ] P6.12 Reload and verify no geometry drift.
Gate: draw/edit/save/reload rooms reliably.

## Phase 7 — Appliance management
- [ ] P7.1 Catalogue/custom definition schemas.
- [ ] P7.2 Seed reviewed starter catalogue.
- [ ] P7.3 Catalogue list/search.
- [ ] P7.4 Custom appliance CRUD.
- [ ] P7.5 Project appliance instance schema.
- [ ] P7.6 Add/update/delete instances.
- [ ] P7.7 Validate project/room references.
- [ ] P7.8 Schedule form and validation.
- [ ] P7.9 Appliance markers on canvas.
- [ ] P7.10 Move/reassign appliance.
- [ ] P7.11 Save/reload positions and schedules.
Gate: appliance data and placements persist.

## Phase 8 — Energy engine
- [ ] P8.1 Versioned input/output contracts.
- [ ] P8.2 Daily energy function.
- [ ] P8.3 Weekly and average daily functions.
- [ ] P8.4 Period/monthly energy.
- [ ] P8.5 PKR cost estimate.
- [ ] P8.6 Appliance aggregation.
- [ ] P8.7 Room aggregation.
- [ ] P8.8 Validation and edge cases.
- [ ] P8.9 Assumptions/calculation version metadata.
- [ ] P8.10 Unit/API tests.
- [ ] P8.11 Gateway snapshot assembly integration.
Gate: proposal examples pass; all authoritative results come from Energy Service.

## Phase 9 — Analytics
- [ ] P9.1 Analytics response contract.
- [ ] P9.2 Energy/cost summary cards.
- [ ] P9.3 Period selector.
- [ ] P9.4 Daily/weekly/monthly charts.
- [ ] P9.5 Appliance breakdown.
- [ ] P9.6 Room breakdown.
- [ ] P9.7 Highest-consumption indicators.
- [ ] P9.8 Floor-plan consumption visualization.
- [ ] P9.9 Disclaimer and UI states.
Gate: charts use real Energy Service responses.

## Phase 10 — Scenarios
- [ ] P10.1 Immutable baseline/alternative snapshots.
- [ ] P10.2 Scenario CRUD.
- [ ] P10.3 Copy baseline into alternative.
- [ ] P10.4 Edit scenario schedules/quantities only.
- [ ] P10.5 Calculate both snapshots through Energy Service.
- [ ] P10.6 kWh/PKR deltas.
- [ ] P10.7 Percentage change; N/A if baseline is zero.
- [ ] P10.8 Comparison UI/charts.
- [ ] P10.9 Test baseline/live project isolation.
Gate: scenario comparison is reproducible.

## Phase 11 — RabbitMQ reports
- [ ] P11.1 Report job schema/status lifecycle.
- [ ] P11.2 Durable RabbitMQ exchange/queue.
- [ ] P11.3 Publisher with confirms.
- [ ] P11.4 Idempotent worker.
- [ ] P11.5 Bounded retries and dead-letter queue.
- [ ] P11.6 CSV generation/escaping.
- [ ] P11.7 Artifact storage abstraction.
- [ ] P11.8 Status API.
- [ ] P11.9 Owner-protected download.
- [ ] P11.10 Worker/failure/download tests.
Gate: report request-to-download flow works.

## Phase 12 — Release/evaluation
- [ ] P12.1 Cross-service integration tests.
- [ ] P12.2 Playwright full journey.
- [ ] P12.3 Dependency outage/recovery tests.
- [ ] P12.4 Security/authorization review.
- [ ] P12.5 Accessibility/responsive review.
- [ ] P12.6 Formative usability study.
- [ ] P12.7 Record completion, time, errors and feedback/SUS if used.
- [ ] P12.8 Fix priority usability issues.
- [ ] P12.9 Complete technical/user documentation.
- [ ] P12.10 Prepare demo data and presentation.
- [ ] P12.11 Tag release and document limitations.
Gate: complete MVP journey is reproducible.

## Deferred
VPython 3D, PDF export, advanced heatmaps, undo/redo, extra themes, advanced tariffs, solar/battery, smart meter integration and Urdu localization.
