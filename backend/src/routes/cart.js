import { Router } from "express";
import { z } from "zod";
import { getDb } from "../lib/db.js";
import { authenticate } from "../middleware/authenticate.js";
import { buildCartResponse } from "../utils/cart.js";

const router = Router();

const cartMutationSchema = z.object({
  productId: z.string().min(1),
  quantity: z.coerce.number().int().min(1).max(99)
});

const cartDeleteSchema = z.object({
  productId: z.string().min(1).optional()
});

router.use(authenticate);

const getOrCreateCart = (db, userId) => {
  let cart = db.data.carts.find((entry) => entry.userId === userId);
  if (!cart) {
    cart = { userId, items: [], updatedAt: new Date().toISOString() };
    db.data.carts.push(cart);
  }
  return cart;
};

router.get("/", async (request, response) => {
  const db = await getDb();
  const cart = getOrCreateCart(db, request.user.id);
  return response.json(buildCartResponse(cart, db.data.products));
});

router.post("/", async (request, response) => {
  const payload = cartMutationSchema.parse(request.body);
  const db = await getDb();
  const product = db.data.products.find((entry) => entry.id === payload.productId);

  if (!product) {
    return response.status(404).json({ message: "Product not found." });
  }

  const cart = getOrCreateCart(db, request.user.id);
  const existingItem = cart.items.find((entry) => entry.productId === payload.productId);

  if (existingItem) {
    existingItem.quantity += payload.quantity;
  } else {
    cart.items.push({
      productId: payload.productId,
      quantity: payload.quantity
    });
  }

  cart.updatedAt = new Date().toISOString();
  await db.write();

  return response.status(201).json(buildCartResponse(cart, db.data.products));
});

router.put("/", async (request, response) => {
  const payload = cartMutationSchema.parse(request.body);
  const db = await getDb();
  const cart = getOrCreateCart(db, request.user.id);
  const existingItem = cart.items.find((entry) => entry.productId === payload.productId);

  if (!existingItem) {
    return response.status(404).json({ message: "Cart item not found." });
  }

  existingItem.quantity = payload.quantity;
  cart.updatedAt = new Date().toISOString();
  await db.write();

  return response.json(buildCartResponse(cart, db.data.products));
});

router.delete("/", async (request, response) => {
  const payload = cartDeleteSchema.parse(request.body ?? {});
  const db = await getDb();
  const cart = getOrCreateCart(db, request.user.id);

  if (payload.productId) {
    cart.items = cart.items.filter((entry) => entry.productId !== payload.productId);
  } else {
    cart.items = [];
  }

  cart.updatedAt = new Date().toISOString();
  await db.write();

  return response.json(buildCartResponse(cart, db.data.products));
});

export default router;