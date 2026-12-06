import { describe, it, expect, vi } from "vitest";
import request from "supertest";
import { createApp } from "./app";

vi.hoisted(() => {
  process.env.NODE_ENV = "development";
  process.env.PORT = "8000";
  process.env.LOG_LEVEL = "info";
  process.env.CORS_ORIGINS = "http://localhost:5173";
  process.env.JWT_ISSUER = "test-issuer";
  process.env.JWT_PUBLIC_KEY = "test-public-key";
});

describe("gateway api", () => {
  it("GET /health returns the standard success envelope", async () => {
    const app = createApp();
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.service).toBe("gateway");
    expect(res.body.data.status).toBe("healthy");
    expect(res.body.data.environment).toBe("development");
    expect(res.body.error).toBeNull();
    expect(res.body.meta.requestId).toBeDefined();
  });

  it("GET /api/v1/health returns the standard success envelope", async () => {
    const app = createApp();
    const res = await request(app).get("/api/v1/health");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.service).toBe("gateway");
  });

  it("generates a request id and echoes a validated incoming request id", async () => {
    const app = createApp();
    const res = await request(app).get("/health");
    expect(res.headers["x-request-id"]).toBeDefined();
    expect(res.body.meta.requestId).toBe(res.headers["x-request-id"]);

    const echoed = await request(app)
      .get("/health")
      .set("X-Request-Id", "client-request-123");
    expect(echoed.headers["x-request-id"]).toBe("client-request-123");
    expect(echoed.body.meta.requestId).toBe("client-request-123");
  });

  it("returns the standard error envelope for unknown routes", async () => {
    const app = createApp();
    const res = await request(app).get("/not-a-route");
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.data).toBeNull();
    expect(res.body.error.code).toBe("NOT_FOUND");
    expect(res.body.meta.requestId).toBeDefined();
  });

  it("returns the standard error envelope for unexpected errors", async () => {
    const app = createApp();
    app.get("/boom", () => {
      throw new Error("boom");
    });
    const res = await request(app).get("/boom");
    expect(res.status).toBe(500);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe("INTERNAL_SERVER_ERROR");
    expect(res.body.error.message).toBe("An unexpected error occurred.");
    expect(res.body.meta.requestId).toBeDefined();
  });
});