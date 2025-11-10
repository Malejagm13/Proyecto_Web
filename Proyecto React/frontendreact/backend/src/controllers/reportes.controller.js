import { pool } from "../config/db.js";

export const getReportes = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM reportes");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener reportes", error });
  }
};

export const createReporte = async (req, res) => {
  try {
    const { usuario_id, historico_ingresos, historico_egresos, deudas } = req.body;

    const [result] = await pool.query(
      "INSERT INTO reportes (usuario_id, historico_ingresos, historico_egresos, deudas) VALUES (?, ?, ?, ?)",
      [
        usuario_id,
        JSON.stringify(historico_ingresos),
        JSON.stringify(historico_egresos),
        deudas,
      ]
    );

    res.status(201).json({ mensaje: "Reporte creado", id: result.insertId });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear reporte", error });
  }
};
