import { Router } from "express";
import { type HealthResponse } from "@wattwise/shared-types";
import { env } from "../config/env";

export function healthRouter() {
  const router = Router();

  router.get("/health", (req, res) => {
    const body: HealthResponse = {
      success: true,
      data: {
        service: "appliance",
        status: "healthy",
        timestamp: new Date().toISOString(),
        version: "1.0.0",
        environment: env.NODE_ENV
      },
      error: null,
      meta: { requestId: req.id ?? "" }
    };
    res.json(body);
  });

  return router;
}