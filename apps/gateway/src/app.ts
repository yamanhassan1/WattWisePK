import express, { type Express } from "express";
import cors from "cors";
import { env } from "./config/env";
import { requestId } from "./middleware/requestId";
import { loggingMiddleware } from "./middleware/logging";
import { errorHandler } from "./middleware/errorHandler";
import { notFoundHandler } from "./middleware/notFound";
import { healthRouter } from "./routes/health";

export function createApp(): Express {
  const app = express();

  app.use(
    cors({
      origin: env.CORS_ORIGINS.split(",").map((origin) => origin.trim()).filter(Boolean)
    })
  );
  app.use(requestId);
  app.use(express.json({ limit: env.REQUEST_BODY_LIMIT_BYTES }));
  app.use(loggingMiddleware);

  if (env.SECURITY_HEADERS_ENABLED) {
    app.use((_req, res, next) => {
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("X-Frame-Options", "DENY");
      res.setHeader("Referrer-Policy", "no-referrer");
      res.setHeader("Content-Security-Policy", "default-src 'self'");
      next();
    });
  }

  app.use(healthRouter());
  app.use("/api/v1", healthRouter());
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}