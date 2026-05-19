import { Router } from "express";
import { z } from "zod";
import { getDb } from "../lib/db.js";
import { authenticate } from "../middleware/authenticate.js";
import { buildCartResponse } from "../utils/cart.js";

const router = Router();

const orderSchema = z.object({
  shippingAddress: z.object({
    fullName: z.string().min(2).max(120),
    phone: z.string().min(6).max(30),
    city: z.string().min(2).max(60),
    addressLine1: z.string().min(4).max(200)
  }),
  paymentMethod: z.enum(["stripe", "cash_on_delivery"]).default("stripe")
});

router.use(authenticate);

router.post("/", async (request, response) => {
  const payload = orderSchema.parse(request.body);
  const db = await getDb();
  const cart = db.data.carts.find((entry) => entry.userId === request.user.id) ?? {
    userId: request.user.id,
    items: []
  };
  const cartResponse = buildCartResponse(cart, db.data.products);

  if (cartResponse.items.length === 0) {
    return response.status(400).json({ message: "Cart is empty." });
  }

  const order = {
    id: crypto.randomUUID(),
    userId: request.user.id,
    items: cartResponse.items,
    totalAmount: cartResponse.summary.totalAmount,
    totalItems: cartResponse.summary.totalItems,
    shippingAddress: payload.shippingAddress,
    paymentMethod: payload.paymentMethod,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  db.data.orders.push(order);
  cart.items = [];
  cart.updatedAt = new Date().toISOString();
  await db.write();

  return response.status(201).json({
    message: "Order placed successfully.",
    order
  });
});

router.get("/", async (request, response) => {
  const db = await getDb();
  const orders = db.data.orders
    .filter((entry) => entry.userId === request.user.id)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));

  return response.json({
    items: orders,
    total: orders.length
  });
});

export default router;