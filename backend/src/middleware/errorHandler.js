import { ZodError } from "zod";
import { logger } from "../lib/logger.js";

export const notFoundHandler = (request, response) =>
  response.status(404).json({
    message: `Route ${request.method} ${request.originalUrl} not found.`
  });

export const errorHandler = (error, request, response, next) => {
  if (error instanceof ZodError) {
    return response.status(400).json({
      message: "Validation failed.",
      issues: error.issues
    });
  }

  logger.error("Unhandled application error", {
    method: request.method,
    path: request.originalUrl,
    message: error.message
  });

  return response.status(500).json({
    message: "Internal server error."
  });
};