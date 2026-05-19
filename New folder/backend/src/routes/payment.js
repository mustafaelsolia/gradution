import { Router } from "express";
import Stripe from "stripe";
import { getDb } from "../lib/db.js";
import { env } from "../config/env.js";
import { authenticate } from "../middleware/authenticate.js";
import { buildCartResponse } from "../utils/cart.js";

const router = Router();

router.use(authenticate);

router.post("/checkout", async (request, response) => {
  const db = await getDb();
  const cart = db.data.carts.find((entry) => entry.userId === request.user.id) ?? {
    userId: request.user.id,
    items: []
  };
  const cartResponse = buildCartResponse(cart, db.data.products);

  if (cartResponse.items.length === 0) {
    return response.status(400).json({ message: "Cart is empty." });
  }

  if (env.PAYMENT_MODE === "mock" || !env.STRIPE_SECRET_KEY.startsWith("sk_test_")) {
    return response.json({
      provider: "stripe",
      mode: "mock",
      currency: env.STRIPE_CURRENCY,
      amount: cartResponse.summary.totalAmount,
      clientSecret: "mock_client_secret_for_local_demo",
      paymentIntentId: "mock_pi_local_demo",
      testCard: "4242 4242 4242 4242",
      message: "Set PAYMENT_MODE=stripe and provide a valid Stripe test secret key to create a real Stripe PaymentIntent."
    });
  }

  const stripe = new Stripe(env.STRIPE_SECRET_KEY);
  const paymentIntent = await stripe.paymentIntents.create({
    amount: Math.round(cartResponse.summary.totalAmount * 100),
    currency: env.STRIPE_CURRENCY,
    automatic_payment_methods: {
      enabled: true
    },
    metadata: {
      userId: request.user.id,
      itemCount: String(cartResponse.summary.totalItems)
    }
  });

  return response.status(201).json({
    provider: "stripe",
    mode: "stripe",
    currency: env.STRIPE_CURRENCY,
    amount: cartResponse.summary.totalAmount,
    paymentIntentId: paymentIntent.id,
    clientSecret: paymentIntent.client_secret,
    testCard: "4242 4242 4242 4242"
  });
});

export default router;