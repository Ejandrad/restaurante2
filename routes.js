import express from "express";
import pool from "./db.js";
const router = express.Router();

router.post("/clientes/registrar", async (req, res) => {
  const { nombre, email, telefono } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO clientes (nombre, email, telefono) VALUES ($1,$2,$3) RETURNING *",
      [nombre, email, telefono]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/clientes/login", async (req, res) => {
  const { email, telefono } = req.body;
  const result = await pool.query(
    "SELECT * FROM clientes WHERE email=$1 AND telefono=$2",
    [email, telefono]
  );
  res.json(result.rows[0] || { error: "Credenciales inválidas" });
});

router.post("/ordenes", async (req, res) => {
  const { cliente_id, plato } = req.body;
  const result = await pool.query(
    "INSERT INTO ordenes (cliente_id, plato) VALUES ($1,$2) RETURNING *",
    [cliente_id, plato]
  );
  res.json(result.rows[0]);
});

router.get("/ordenes/:cliente_id", async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM ordenes WHERE cliente_id=$1",
    [req.params.cliente_id]
  );
  res.json(result.rows);
});

router.put("/ordenes/:id", async (req, res) => {
  const { estado } = req.body;
  const result = await pool.query(
    "UPDATE ordenes SET estado=$1 WHERE id=$2 RETURNING *",
    [estado, req.params.id]
  );
  res.json(result.rows[0]);
});

export default router;