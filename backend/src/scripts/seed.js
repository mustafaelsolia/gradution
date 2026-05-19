import { resetDb } from "../lib/db.js";

await resetDb();
console.log("Database reset and seeded successfully.");