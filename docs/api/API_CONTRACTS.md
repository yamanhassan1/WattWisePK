# API Contracts (Initial Draft)

All browser-facing endpoints are under `/api/v1` at Gateway. Use JSON, camelCase, ISO-8601 timestamps, opaque IDs and explicit units (`wattageW`, `energyKwh`, `ratePkrPerKwh`, `costPkr`). See `docs/api/ERROR_CODES.md` for the centralized error-code registry.

Success: `{ "data": {}, "meta": { "requestId": "..." } }`
Error: `{ "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [], "requestId": "..." } }`

Status codes: 200, 201, 202, 204, 400, 401, 403, 404, 409, 422, 429, 500, 502, 503.

## Auth
POST `/auth/register`, `/auth/login`, `/auth/refresh`, `/auth/logout`; GET `/auth/me`.

## Projects
POST/GET `/projects`; GET/PATCH/DELETE `/projects/:projectId`; POST `/projects/:projectId/rooms`; PATCH/DELETE `/projects/:projectId/rooms/:roomId`; PUT `/projects/:projectId/layout`.

## Appliances
GET `/appliances/catalogue`; POST `/appliances/custom`; PATCH/DELETE `/appliances/custom/:id`; GET/POST `/projects/:projectId/appliances`; PATCH/DELETE `/projects/:projectId/appliances/:instanceId`.

## Energy

The Energy Service owns calculation of a single explicit appliance snapshot:

- `POST /energy/calculate` — full result: totals, per-appliance and per-room results, calculation version and assumptions.
- `POST /energy/aggregate` — aggregation breakdown.

Input includes `schemaVersion`, `periodDays` (default `30`) and `ratePkrPerKwh`, plus an explicit appliance snapshot. Output includes totals, per-appliance and per-room results, calculation version and assumptions.

Comparison of baseline vs. alternative is owned by the Scenario Service (`POST /projects/:projectId/scenarios/:scenarioId/compare`), which requests calculations from Energy for both snapshots; Energy does not own comparison.

## Scenarios

All scenario endpoints are project-scoped under the Gateway:

- `POST /projects/:projectId/scenarios`
- `GET /projects/:projectId/scenarios`
- `GET /projects/:projectId/scenarios/:scenarioId`
- `PATCH /projects/:projectId/scenarios/:scenarioId`
- `DELETE /projects/:projectId/scenarios/:scenarioId`
- `POST /projects/:projectId/scenarios/:scenarioId/compare`

## Reports
POST `/reports` returns 202 with reportId/status queued only after durable publish confirmation; GET `/reports/:reportId`; GET `/reports/:reportId/download`.

## Example calculation input
{
  "schemaVersion": 1,
  "periodDays": 30,
  "ratePkrPerKwh": 55,
  "appliances": [{
    "id": "fan-1", "name": "Fan", "roomId": "bedroom",
    "roomName": "Bedroom", "wattageW": 100, "quantity": 1,
    "hoursPerActiveDay": 8, "activeDaysPerWeek": 7
  }]
}
