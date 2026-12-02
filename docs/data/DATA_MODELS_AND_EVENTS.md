# Data Models and Messaging

## Auth DB
User: id, normalized unique email, passwordHash, displayName, timestamps.
Session: id, userId, tokenHash, expiresAt, revokedAt, createdAt. Never store raw refresh tokens.

## Project DB
Project: id, ownerId, name, description, timestamps.
Room: id, projectId, name, widthM, heightM, position{xM,yM}, optional rotationDeg.
Layout metadata: projectId, coordinateSystemVersion, gridSizeM, updatedAt.

## Appliance DB
ApplianceDefinition: id, optional ownerId for custom entries, name, category, defaultWattageW, iconKey, isCustom.
ApplianceInstance: id, ownerId, projectId, roomId, definitionId, displayName, wattageW, quantity, schedule{hoursPerActiveDay,activeDaysPerWeek}, position{xM,yM}.

## Energy DB
Optional calculation audit record: calculationId, ownerId, inputSnapshotHash, calculationVersion, periodDays, ratePkrPerKwh, result snapshot, createdAt. Do not use stale cached results as authoritative.

## Scenario DB
Scenario: id, ownerId, projectId, name, baselineSnapshot, alternativeSnapshot, snapshot versions, timestamps. Comparison stores calculation version and baseline/alternative result snapshots, deltas and percentage (nullable if baseline is zero).

## Report DB
ReportJob: id, ownerId, projectId, optional scenarioId, status queued|processing|completed|failed, immutable input snapshot/reference, artifact key/path, safe error code, timestamps.

Artifact storage uses a storage abstraction; initial implementation uses local filesystem (`ARTIFACT_STORAGE_PATH`), with owner-protected downloads and completed-status enforcement.

## RabbitMQ envelope
`{ messageId, eventName, eventVersion, occurredAt, correlationId, producer, payload }`.

MVP report workflow topology:
- Exchange: `wattwise.events` (direct)
- Routing key: `report.requested.v1`
- Queue: `reports.generate.v1` (durable, with dead-letter queue `reports.generate.dlq`)
- Binding: `wattwise.events` -> `reports.generate.v1` on `report.requested.v1`

Payload includes reportId, verified ownerId, projectId, immutable snapshot and format csv.

Consumers must be idempotent; use publisher confirms, durable queues/persistent messages, bounded retries and dead-letter queue. Never put credentials/tokens in messages. Each service validates cross-service references through APIs, not MongoDB joins.
