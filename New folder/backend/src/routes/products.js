import { Router } from "express";
import { getDb } from "../lib/db.js";

const router = Router();

router.get("/", async (request, response) => {
  const db = await getDb();
  return response.json({
    items: db.data.products,
    total: db.data.products.length
  });
});

router.get("/:id", async (request, response) => {
  const db = await getDb();
  const product = db.data.products.find((entry) => entry.id === request.params.id);

  if (!product) {
    return response.status(404).json({ message: "Product not found." });
  }

  return response.json(product);
});

export default router;