# Security, Testing and Operations

## Security

- Hash passwords using a modern password hashing algorithm.
- Use short-lived access tokens and secure refresh-token rotation/revocation.
- Verify tokens at Gateway and enforce ownership inside owning services.
- Strip client-supplied internal identity headers; trusted identity context is created by Gateway.
- Validate all body/query/route inputs; prevent mass assignment.
- Apply rate limits, CORS allowlist, security headers, request size limits and timeouts.
- Keep secrets in environment variables; commit only `.env.example`.
- Never log passwords, tokens or sensitive content.
- Sanitize report filenames and prevent path traversal.
- Protect downloads by owner and completed status.

## Authentication and Session Management

- Access tokens: short-lived JWT (initial TTL: 900 seconds), signed and verified via Auth Service keys.
- Refresh tokens: rotated on use; reuse detection revokes the token family.
- Logout: revokes refresh token and rejects access tokens via revocation mechanism.
- Session revocation: supported by session identifier (user/session scoped).
- Internal service-to-service authentication: Gateway issues and validates internal service tokens; services accept Gateway-issued identity context only, never client-supplied identity headers.

## Rate Limits, Timeouts, CORS and Security Headers (initial values)

- Rate limits: general 300 requests/minute per token; auth endpoints 10 requests/minute per identifier (60s window).
- Timeouts: Gateway request timeout 30s; upstream (Gateway→service) timeout 10s.
- CORS: default allowlist `http://localhost:5173`; production origin TBD (owner decision).
- Security headers (enabled by default): `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Strict-Transport-Security`, `Referrer-Policy`, `Content-Security-Policy: default-src 'self'`, `Permissions-Policy`.

## Report Storage and Download Security

- Report artifact storage uses a storage abstraction; initial implementation uses local filesystem (`ARTIFACT_STORAGE_PATH`).
- Downloads require owner identity and completed status.
- Path traversal protection and sanitized report filenames.

## Testing

- Unit: energy formulas, validation, coordinate transforms, scenario zero-baseline, CSV escaping.
- API: auth, ownership, project/room CRUD, appliance operations, energy contracts, scenario snapshot isolation, report lifecycle/download authorization.
- Integration: Gateway-to-service, separate DB configuration, RabbitMQ publish/consume/retry/idempotency, snapshot assembly/failure.
- Frontend: forms, protected routes, project flow, editor interactions, charts, scenario comparison, report states.
- E2E: register/login -> project -> rooms -> appliances -> energy -> scenario -> compare -> CSV download.

## Required quality gates

Typecheck, lint, unit tests, relevant integration/API tests, frontend build and release E2E. Never weaken tests to obtain a green build. Report environment-dependent tests that could not run.

## Docker/local environment

Use Docker Compose for web, Gateway, six services, MongoDB and RabbitMQ. Each service has its own DB name/configuration. Use service DNS names between containers, named volumes and health checks. Ports and secrets are configurable. Validate required environment variables at startup. Suggested ports: web 5173, gateway 8000, services 8001–8006, MongoDB 27017, RabbitMQ 5672/15672.

(End of document)
