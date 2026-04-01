const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: "postgresql://postgres:password@localhost:5432/postgres", // luego cambia esto por Supabase
});

// Ruta de prueba
app.get("/", (req, res) => {
  res.send("Servidor CHINO BROASTER funcionando 🚀");
});

// Productos
app.get("/productos", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.json(result.rows);
});

// Puerto
app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000 🚀");
});