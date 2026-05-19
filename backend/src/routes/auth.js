import { Router } from "express";
import { z } from "zod";
import { comparePassword, generateToken, hashPassword } from "../lib/auth.js";
import { getDb } from "../lib/db.js";
import { authenticate } from "../middleware/authenticate.js";

const router = Router();

const signupSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().transform((value) => value.toLowerCase()),
  password: z.string().min(6).max(128)
});

const loginSchema = z.object({
  email: z.email().transform((value) => value.toLowerCase()),
  password: z.string().min(6).max(128)
});

router.post("/signup", async (request, response) => {
  const payload = signupSchema.parse(request.body);
  const db = await getDb();
  const existingUser = db.data.users.find((entry) => entry.email === payload.email);

  if (existingUser) {
    return response.status(409).json({ message: "Email already registered." });
  }

  const now = new Date().toISOString();
  const user = {
    id: crypto.randomUUID(),
    name: payload.name,
    email: payload.email,
    passwordHash: await hashPassword(payload.password),
    createdAt: now
  };

  db.data.users.push(user);
  db.data.carts.push({
    userId: user.id,
    items: [],
    updatedAt: now
  });
  await db.write();

  const token = generateToken(user);

  return response.status(201).json({
    message: "Account created successfully.",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  });
});

router.post("/login", async (request, response) => {
  const payload = loginSchema.parse(request.body);
  const db = await getDb();
  const user = db.data.users.find((entry) => entry.email === payload.email);

  if (!user) {
    return response.status(401).json({ message: "Invalid email or password." });
  }

  const passwordMatches = await comparePassword(payload.password, user.passwordHash);

  if (!passwordMatches) {
    return response.status(401).json({ message: "Invalid email or password." });
  }

  const token = generateToken(user);

  return response.json({
    message: "Login successful.",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    }
  });
});

router.post("/logout", (request, response) =>
  response.json({
    message: "Logout successful. Discard the token on the client."
  })
);

router.get("/me", authenticate, async (request, response) => response.json({ user: request.user }));

export default router;