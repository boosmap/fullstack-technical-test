import express from "express";
import { port } from "./config";
import { pool } from "./db";
import { deliveriesRouter } from "./deliveries/routes";

async function main() {
  // Fail fast if the database is not reachable.
  await pool.query("SELECT 1");

  const app = express();
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });
  app.use("/deliveries", deliveriesRouter);

  app.listen(port(), () => {
    console.log(`API listening on :${port()}`);
  });
}

main().catch((err) => {
  console.error("startup failed:", err.message);
  process.exit(1);
});
