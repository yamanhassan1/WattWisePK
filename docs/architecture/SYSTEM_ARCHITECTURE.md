# System Architecture

## Components
React web client -> API Gateway -> Auth, Project, Appliance, Energy, Scenario, Report services. Each service owns a separate MongoDB database. RabbitMQ handles asynchronous report jobs and documented events.

## Rules
- Browser communicates only with Gateway.
- Gateway verifies access token and routes requests.
- Owning service independently enforces resource ownership.
- No cross-service database access.
- REST for synchronous calls; RabbitMQ for asynchronous jobs/events.
- Energy Service is authoritative for all kWh/PKR calculations.
- Cross-service workflows use APIs and explicit immutable/versioned snapshots.
- Dependency failure returns a clear error, not fabricated data.

## Suggested local ports
Web 5173; Gateway 8000; Auth 8001; Project 8002; Appliance 8003; Energy 8004; Scenario 8005; Report 8006; MongoDB 27017; RabbitMQ AMQP 5672 and management 15672. Make ports configurable and use Compose service DNS names between containers.

## Energy workflow
Gateway/orchestration retrieves project, room and appliance data through owning service APIs, validates relationships, builds a versioned snapshot and sends it to Energy Service. Energy Service calculates only from the supplied snapshot; it never queries other databases.

## Report workflow
Report Service creates a job, publishes a durable RabbitMQ message with publisher confirmation, worker processes an immutable input snapshot, generates CSV, stores artifact and updates status. User polls status and downloads an owner-protected completed report.

## Failure rules
Use bounded timeouts, clear dependency errors, correlation IDs, idempotent consumers, bounded retries and dead-letter queues. Never silently omit appliances or report success before durable queueing is confirmed.
