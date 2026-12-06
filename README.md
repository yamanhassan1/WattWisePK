# WattWise PK

## What WattWise PK is

WattWise PK is a visual household electricity planning and savings simulator. Users create a household project, draw rooms on a 2D floor plan, place appliances, configure wattage and usage schedules, view estimated kWh/PKR, compare scenarios and export CSV reports.

## Core capabilities

- User registration, login and session management.
- Household project management (create, rename, save, delete).
- 2D floor-plan editor: rooms, grid, zoom, pan, select, move, resize, labels.
- Appliance catalogue, custom appliances, placements and schedules.
- Daily, weekly and monthly consumption; appliance-wise and room-wise breakdowns.
- User-entered flat PKR/kWh rate cost estimate.
- Baseline and alternative scenario comparison.
- Asynchronous CSV report export with assumptions and disclaimer.

## Technology stack

Web: React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui, Zustand, React Router, React Hook Form, Zod, Konva/React Konva, Recharts.
Backend: Node.js, Express, TypeScript.
Data: MongoDB / Mongoose. Messaging: RabbitMQ. Infrastructure: Docker Compose. Testing: Vitest, Supertest, React Testing Library, Playwright.

## Architecture

Browser -> API Gateway -> Auth, Project, Appliance, Energy, Scenario, Report services. Each service owns its own MongoDB database. REST for synchronous calls; RabbitMQ for asynchronous report jobs. Energy Service is the single authoritative calculation engine.

## Documentation structure

- `docs/product/` — product requirements.
- `docs/architecture/` — system architecture and architecture decisions.
- `docs/services/` — service catalog.
- `docs/api/` — API contracts and error-code registry.
- `docs/data/` — data models and events.
- `docs/design/` — UX and floor-plan specification.
- `docs/engineering/` — security, testing, operations and environment variables.
- `docs/roadmap/` — build roadmap and task templates.

## Development conventions

Defined in `AGENTS.md`: browser calls only the API Gateway; gateway verifies tokens; services enforce ownership; per-service database ownership; REST sync / RabbitMQ async; Energy Service owns calculations; failures return clear errors; TypeScript; validate inputs; pure deterministic energy calculations; idempotent RabbitMQ consumers; no fake success flows; UI loading/empty/error/success states; metres/world units for floor-plan coordinates; no changes to approved decisions without a decision request.

## Development environment (Windows 11)

- Node.js version is pinned in `.nvmrc` (`24.19.0`).
- npm version is pinned via the root `package.json` `packageManager` field (`npm@12.2.0`).
- Commands:
  - Check Node version: `node -v`
  - Check npm version: `npm --version`
  - Install dependencies: `npm install`
  - Run project scripts: `npm run <script>`

## Current project status

Phase 0 documentation and repository foundation in progress. Application implementation has not started.

## Original project summary

WattWise PK is a visual household electricity planning and savings simulator. Users create a household project, draw rooms on a 2D floor plan, place appliances, configure wattage and usage schedules, view estimated kWh/PKR, compare scenarios and export CSV reports.

Stack: React 19, TypeScript, Vite, Tailwind, shadcn/ui, Zustand, React Router, React Hook Form, Zod, Konva/React Konva, Recharts; Node.js, Express, TypeScript; MongoDB/Mongoose; RabbitMQ; Docker Compose; Vitest, Supertest, React Testing Library and Playwright.

Architecture: API Gateway plus Auth, Project, Appliance, Energy, Scenario and Report services. Each service owns its own MongoDB database. REST for synchronous calls; RabbitMQ for asynchronous report jobs. Energy Service is the single authoritative calculation engine.

MVP excludes AI chat, IoT monitoring, tariff scraping, utility integrations, payments, ML prediction, Kubernetes and full 3D modeling. VPython 3D is deferred until the core MVP is stable.

(End of document)
