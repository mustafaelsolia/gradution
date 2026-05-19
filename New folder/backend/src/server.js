import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./lib/logger.js";
import { getDb } from "./lib/db.js";

const startServer = async () => {
  await getDb();
  const app = createApp();

  app.listen(env.PORT, () => {
    logger.info(`Backend listening on http://localhost:${env.PORT}`);
  });
};

startServer().catch((error) => {
  logger.error("Failed to start server", { message: error.message });
  process.exit(1);
});