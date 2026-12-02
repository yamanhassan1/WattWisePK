# Environment Variable Specification

Applies to the API Gateway and all six services. Values marked *required* must be present; others have defaults. Real secrets must never be committed — only `.env.example` is committed (per `AGENTS.md`).

## Gateway (port 8000)

| Variable | Required | Default | Description |
|---|---|---|---|
| NODE_ENV | yes | production | Environment name. |
| PORT | no | 8000 | Gateway port. |
| LOG_LEVEL | no | info | Structured log level. |
| CORS_ORIGINS | no | http://localhost:5173 | Comma-separated CORS allowlist. |
| RATE_LIMIT_WINDOW_MS | no | 60000 | Rate-limit window. |
| RATE_LIMIT_MAX | no | 300 | General request limit per window. |
| RATE_LIMIT_AUTH_WINDOW_MS | no | 60000 | Stricter auth rate-limit window. |
| RATE_LIMIT_AUTH_MAX | no | 10 | Stricter auth request limit per window. |
| REQUEST_BODY_LIMIT_BYTES | no | 1048576 | Request body size limit. |
| GATEWAY_TIMEOUT_MS | no | 30000 | Gateway request timeout. |
| UPSTREAM_TIMEOUT_MS | no | 10000 | Gateway→service timeout. |
| JWT_ISSUER | yes | — | JWT issuer. |
| JWT_PUBLIC_KEY | yes | — | JWT public key (verification). |
| JWT_TTL_SECONDS | no | 900 | Access token TTL. |
| SECURITY_HEADERS_ENABLED | no | true | Enable security headers. |

## Auth Service (port 8001)

| Variable | Required | Default | Description |
|---|---|---|---|
| NODE_ENV | yes | production | Environment name. |
| PORT | no | 8001 | Auth service port. |
| LOG_LEVEL | no | info | Structured log level. |
| MONGODB_URI_AUTH | yes | — | MongoDB connection (DB: `wattwise_auth`). |
| JWT_ISSUER | yes | — | JWT issuer. |
| JWT_PRIVATE_KEY | yes | — | JWT private key (token signing). |
| JWT_PUBLIC_KEY | yes | — | JWT public key (verification). |
| ACCESS_TOKEN_TTL_SECONDS | no | 900 | Access token TTL. |
| REFRESH_TOKEN_TTL_SECONDS | no | 604800 | Refresh token TTL. |
| PASSWORD_HASH_ROUNDS | no | 12 | bcrypt-style rounds. |

## Project Service (port 8002)

| Variable | Required | Default | Description |
|---|---|---|---|
| NODE_ENV | yes | production | Environment name. |
| PORT | no | 8002 | Project service port. |
| LOG_LEVEL | no | info | Structured log level. |
| MONGODB_URI_PROJECTS | yes | — | MongoDB connection (DB: `wattwise_projects`). |

## Appliance Service (port 8003)

| Variable | Required | Default | Description |
|---|---|---|---|
| NODE_ENV | yes | production | Environment name. |
| PORT | no | 8003 | Appliance service port. |
| LOG_LEVEL | no | info | Structured log level. |
| MONGODB_URI_APPLIANCES | yes | — | MongoDB connection (DB: `wattwise_appliances`). |

## Energy Service (port 8004)

| Variable | Required | Default | Description |
|---|---|---|---|
| NODE_ENV | yes | production | Environment name. |
| PORT | no | 8004 | Energy service port. |
| LOG_LEVEL | no | info | Structured log level. |
| MONGODB_URI_ENERGY | yes | — | MongoDB connection (DB: `wattwise_energy`). |
| CALCULATION_VERSION | no | 1 | Calculation version. |

## Scenario Service (port 8005)

| Variable | Required | Default | Description |
|---|---|---|---|
| NODE_ENV | yes | production | Environment name. |
| PORT | no | 8005 | Scenario service port. |
| LOG_LEVEL | no | info | Structured log level. |
| MONGODB_URI_SCENARIOS | yes | — | MongoDB connection (DB: `wattwise_scenarios`). |
| ENERGY_SERVICE_URL | yes | http://energy:8004 | Internal Energy Service base URL. |

## Report Service (port 8006)

| Variable | Required | Default | Description |
|---|---|---|---|
| NODE_ENV | yes | production | Environment name. |
| PORT | no | 8006 | Report service port. |
| LOG_LEVEL | no | info | Structured log level. |
| MONGODB_URI_REPORTS | yes | — | MongoDB connection (DB: `wattwise_reports`). |
| RABBITMQ_URL | yes | amqp://localhost | RabbitMQ connection. |
| ARTIFACT_STORAGE_PATH | no | ./var/reports | Local artifact storage root. |

## Shared Infrastructure

| Variable | Required | Default | Description |
|---|---|---|---|
| MONGODB_URI | yes | — | Infrastructure MongoDB (operations). |
| RABBITMQ_URL | yes | amqp://localhost | RabbitMQ connection (Gateway/services). |
| RABBITMQ_EXCHANGE | no | wattwise.events | Event exchange. |
| RABBITMQ_REPORT_QUEUE | no | reports.generate.v1 | Report generation queue. |
| RABBITMQ_REPORT_DLQ | no | reports.generate.dlq | Report dead-letter queue. |

(End of document)
