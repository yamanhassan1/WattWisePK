import type { Request, Response, NextFunction } from "express";
import pino from "pino";
import { env } from "../config/env";

export const logger = pino({
  level: env.LOG_LEVEL,
  base: { service: "appliance" }
});

export function loggingMiddleware(req: Request, res: Response, next: NextFunction) {
  const startAt = Date.now();
  res.on("finish", () => {
    logger.info(
      {
        requestId: req.id,
        method: req.method,
        url: req.originalUrl,
        statusCode: res.statusCode,
        durationMs: Date.now() - startAt
      },
      "request completed"
    );
  });
  next();
}