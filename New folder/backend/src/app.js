import cors from "cors";
import express from "express";
import morgan from "morgan";
import path from "node:path";
import { fileURLToPath } from "node:url";
import authRoutes from "./routes/auth.js";
import cartRoutes from "./routes/cart.js";
import ordersRoutes from "./routes/orders.js";
import paymentRoutes from "./routes/payment.js";
import productsRoutes from "./routes/products.js";
import { env } from "./config/env.js";
import { logger } from "./lib/logger.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const createApp = () => {
  const app = express();

  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(",").map((value) => value.trim()),
      credentials: false
    })
  );
  app.use(express.json());
  app.use(
    morgan("dev", {
      stream: {
        write: (message) => logger.info(message.trim())
      }
    })
  );

  app.get("/api/health", (request, response) =>
    response.json({
      status: "ok",
      uptime: process.uptime()
    })
  );

  app.use("/api/auth", authRoutes);
  app.use("/api/products", productsRoutes);
  app.use("/api/cart", cartRoutes);
  app.use("/api/orders", ordersRoutes);
  app.use("/api/payment", paymentRoutes);

  if (env.SERVE_FRONTEND) {
    const frontendDir = path.resolve(__dirname, env.FRONTEND_DIST);
    app.use(express.static(frontendDir));
    app.get(/^(?!\/api).*/, (request, response) => {
      response.sendFile(path.join(frontendDir, "index.html"));
    });
  }

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};