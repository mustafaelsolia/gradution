import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(4000),
  JWT_SECRET: z.string().min(16).default("replace_with_a_long_random_secret"),
  JWT_EXPIRES_IN: z.string().default("7d"),
  CORS_ORIGIN: z.string().default("http://localhost:3000"),
  PAYMENT_MODE: z.enum(["mock", "stripe"]).default("mock"),
  STRIPE_SECRET_KEY: z.string().default("sk_test_your_test_key_here"),
  STRIPE_CURRENCY: z.string().default("usd"),
  SERVE_FRONTEND: z
    .string()
    .default("false")
    .transform((value) => value.toLowerCase() === "true"),
  FRONTEND_DIST: z.string().default("../frontend")
});

export const env = envSchema.parse(process.env);