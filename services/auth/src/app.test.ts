import { describe, it, expect } from "vitest";
import request from "supertest";
import { createApp } from "./app";

describe("auth service health", () => {
  it("GET /health returns 200 with healthy status", async () => {
    const app = createApp();
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.service).toBe("auth");
  });
});
