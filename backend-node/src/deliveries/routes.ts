import { Router } from "express";
import { pool } from "../db";
import { paginate } from "./pagination";
import { canTransition, isStatus, Status } from "./status";

export const deliveriesRouter = Router();

const COLUMNS =
  'id, code, customer_name AS "customerName", address, status, eta_minutes AS "etaMinutes", created_at AS "createdAt"';

deliveriesRouter.get("/", async (req, res) => {
  const page = Number(req.query.page);
  const limit = Number(req.query.limit);
  const { limit: take, offset } = paginate(page, limit);

  const { rows } = await pool.query(
    `SELECT ${COLUMNS} FROM deliveries ORDER BY id LIMIT $1 OFFSET $2`,
    [take, offset],
  );
  res.json({ data: rows, page, limit: take });
});

deliveriesRouter.patch("/:id/status", async (req, res) => {
  const id = Number(req.params.id);
  const next = req.body?.status;

  if (!isStatus(next)) {
    return res.status(400).json({ error: "invalid status" });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const current = await client.query("SELECT status FROM deliveries WHERE id = $1 FOR UPDATE", [id]);
    if (current.rowCount === 0) {
      await client.query("ROLLBACK");
      return res.status(404).json({ error: "delivery not found" });
    }

    const from = current.rows[0].status as Status;
    if (!canTransition(from, next)) {
      await client.query("ROLLBACK");
      return res.status(409).json({ error: `cannot move from ${from} to ${next}` });
    }

    const updated = await client.query(
      `UPDATE deliveries SET status = $1 WHERE id = $2 RETURNING ${COLUMNS}`,
      [next, id],
    );
    await client.query("INSERT INTO delivery_events (delivery_id, status) VALUES ($1, $2)", [id, next]);
    await client.query("COMMIT");
    res.json(updated.rows[0]);
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
});
