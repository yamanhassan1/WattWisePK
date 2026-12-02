# Architecture Decisions

1. Six services plus Gateway: Auth, Project, Appliance, Energy, Scenario, Report. This matches the approved proposal.
2. Database ownership: each service has its own MongoDB database; no shared business database.
3. Calculation authority: Energy Service alone calculates authoritative kWh and PKR.
4. Communication: REST synchronous; RabbitMQ asynchronous.
5. Coordinates: floor-plan geometry is persisted in metres/world units, not canvas pixels.
6. 3D visualizer: VPython companion is deferred until core MVP is stable.

## Revision - Technical Readiness Resolutions (2026-12)

Resolved before implementation; full record in docs/architecture/ADR-0002-technical-readiness-decisions.md.

1. Scenario API routes unified to a fully project-scoped hierarchy; Energy calculation vs. Scenario comparison responsibilities clarified; Energy /energy/compare retired in favour of Scenario-driven comparison.
2. RabbitMQ topology resolved: exchange wattwise.events, routing key report.requested.v1, queue reports.generate.v1, dead-letter queue reports.generate.dlq, bounded retries.
3. Centralized error-code registry introduced: docs/api/ERROR_CODES.md.
4. Environment-variable specification introduced: docs/engineering/ENVIRONMENT_VARIABLES.md.
5. Authentication/session management and internal service-to-service authentication specified.
6. Report storage and download security specified.
7. Initial rate limits, timeouts, CORS policy and security headers specified.
8. Billing period default documented: periodDays defaults to 30.
9. Monorepo/toolchain initial decisions recorded (pnpm workspace; Node.js 20 LTS; TypeScript 5.x).

Any change to these decisions requires explicit human approval and documentation.
