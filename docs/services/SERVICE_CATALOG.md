# Service Catalog

## API Gateway
Public entry point; routing, token verification, request IDs, rate limiting, CORS, timeouts and normalized errors. No business database or energy formulas.

## Auth Service
Owns users, password hashes and refresh/session records. Registration, login, refresh, logout and identity.

## Project Service
Owns household projects, rooms and floor-plan geometry. Project/room CRUD and layout persistence.

## Appliance Service
Owns system catalogue, custom appliance definitions and project appliance instances, placements and schedules. Does not calculate energy.

## Energy Service
Owns pure deterministic calculations and optional calculation audit snapshots. Calculates daily/weekly/period energy, cost and appliance/room aggregation for a single explicit snapshot. Does not query other service databases and does not own comparison; baseline-vs-alternative comparison is orchestrated by the Scenario Service through Energy.

## Scenario Service
Owns scenario metadata and immutable baseline/alternative snapshots. Requests calculations from Energy Service; never reimplements formulas or mutates the live project.

## Report Service
Owns report jobs and artifact metadata. Publishes RabbitMQ jobs, runs worker, tracks status and protects downloads. Does not independently calculate energy.
