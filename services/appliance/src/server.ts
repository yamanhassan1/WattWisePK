import { createApp } from "./app";
import { env } from "./config/env";
import { logger } from "./middleware/logging";

const app = createApp();
const server = app.listen(env.PORT, () => {
  logger.info({ port: env.PORT, environment: env.NODE_ENV }, "appliance service started");
});

const shutdown = () => {
  server.close(() => {
    logger.info("appliance service shutdown complete");
    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);