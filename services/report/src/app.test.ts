import { describe, it, expect, vi } from "vitest";
import request from "supertest";
import { createApp } from "./app";

vi.hoisted(() => {
  process.env.NODE_ENV = "development";
  process.env.PORT = "8006";
  process.env.LOG_LEVEL = "info";
  process.env.MONGODB_URI_REPORTS = "mongodb://localhost:27017/wattwise_reports";
  process.env.RABBITMQ_URL = "amqp://localhost";
  process.env.SECURITY_HEADERS_ENABLED = "true";
});

describe("report service health", () => {
  it("GET /health returns 200 with healthy status", async () => {
    const app = createApp();
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.service).toBe("report");
    expect(res.body.data.status).toBe("healthy");
  });
});