# API Error-Code Registry

Centralized registry of error codes used by the API Gateway and the six services. All error responses use the normalized envelope defined in `docs/api/API_CONTRACTS.md`:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "...",
    "details": [],
    "requestId": "..."
  }
}
```

## Registry

| Code | HTTP status | Raised by | Meaning |
|---|---|---|---|
| VALIDATION_ERROR | 400 / 422 | Gateway, all services | Request failed schema validation; `details` carries field-level errors. |
| UNAUTHENTICATED | 401 | Gateway, Auth | Missing, malformed or invalid credentials. |
| INVALID_CREDENTIALS | 401 | Auth | Login failed (bad email/password). |
| TOKEN_EXPIRED | 401 | Auth, Gateway | Access or refresh token expired. |
| TOKEN_REVOKED | 401 | Auth, Gateway | Token revoked (logout or refresh-token reuse). |
| SESSION_REVOKED | 401 | Auth | Session revoked. |
| FORBIDDEN | 403 | Gateway, services | Authenticated but not permitted (ownership violation). |
| NOT_FOUND | 404 | Services | Resource not found or not owned by caller. |
| CONFLICT | 409 | Services, Report | Conflicting state (e.g., operation against wrong resource state). |
| RATE_LIMITED | 429 | Gateway | Rate limit exceeded. |
| UPSTREAM_TIMEOUT | 504 | Gateway | Upstream dependency timed out. |
| SERVICE_UNAVAILABLE | 503 | Gateway, services | Dependency unavailable (MongoDB / RabbitMQ). |
| REPORT_NOT_READY | 409 | Report | Report artifact not completed (download before completion). |
| REPORT_FAILED | 500 | Report | Report job failed; safe error code surfaced. |
| INTERNAL_ERROR | 500 | Services | Unexpected server error. |

## Rules

- The Gateway normalizes upstream errors into this registry.
- Services must not leak stack traces or internal details through `message`.
- Clients must branch on `code`; free-text `message` is human-readable only.

(End of document)
