import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import { seedProducts } from "../data/seedProducts.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, "../../data");
const dataFile = path.join(dataDir, "app.json");

const defaultData = {
  users: [],
  products: seedProducts,
  carts: [],
  orders: []
};

const adapter = new JSONFile(dataFile);
const db = new Low(adapter, defaultData);

const initialize = async () => {
  await fs.mkdir(dataDir, { recursive: true });
  await db.read();
  db.data ||= structuredClone(defaultData);

  if (!Array.isArray(db.data.users)) {
    db.data.users = [];
  }

  if (!Array.isArray(db.data.products) || db.data.products.length === 0) {
    db.data.products = structuredClone(seedProducts);
  }

  if (!Array.isArray(db.data.carts)) {
    db.data.carts = [];
  }

  if (!Array.isArray(db.data.orders)) {
    db.data.orders = [];
  }

  await db.write();
  return db;
};

const dbReady = initialize();

export const getDb = async () => {
  await dbReady;
  return db;
};

export const resetDb = async () => {
  const database = await getDb();
  database.data = structuredClone(defaultData);
  await database.write();
  return database.data;
};