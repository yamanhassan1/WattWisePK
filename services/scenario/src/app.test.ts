import { describe, it, expect, vi } from "vitest";
import request from "supertest";
import { createApp } from "./app";

vi.hoisted(() => {
  process.env.NODE_ENV = "development";
  process.env.PORT = "8005";
  process.env.LOG_LEVEL = "info";
  process.env.MONGODB_URI_SCENARIOS = "mongodb://localhost:27017/wattwise_scenarios";
  process.env.ENERGY_SERVICE_URL = "http://localhost:8004";
  process.env.SECURITY_HEADERS_ENABLED = "true";
});

describe("scenario service health", () => {
  it("GET /health returns 200 with healthy status", async () => {
    const app = createApp();
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.service).toBe("scenario");
    expect(res.body.data.status).toBe("healthy");
  });
});