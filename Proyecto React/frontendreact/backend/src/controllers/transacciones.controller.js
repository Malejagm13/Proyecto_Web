import { pool } from "../config/db.js";


// Obtener todas las transacciones
export const getTransacciones = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM transacciones");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener transacciones", error });
  }
};

// Crear transacción
export const createTransaccion = async (req, res) => {
  try {
    const { cuenta_id, tipo, monto } = req.body;
    const fecha = new Date();

    const [result] = await pool.query(
      "INSERT INTO transacciones (cuenta_id, tipo, monto, fecha) VALUES (?, ?, ?, ?)",
      [cuenta_id, tipo, monto, fecha]
    );

    res.status(201).json({ mensaje: "Transacción creada correctamente", id: result.insertId });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear transacción", error });
  }
};

// Actualizar transacción
export const updateTransaccion = async (req, res) => {
  try {
    const { id } = req.params;
    const { tipo, monto } = req.body;

    const [result] = await pool.query(
      "UPDATE transacciones SET tipo = ?, monto = ? WHERE id = ?",
      [tipo, monto, id]
    );

    if (result.affectedRows === 0) return res.status(404).json({ mensaje: "Transacción no encontrada" });
    res.json({ mensaje: "Transacción actualizada correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar transacción", error });
  }
};

// Eliminar transacción
export const deleteTransaccion = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query("DELETE FROM transacciones WHERE id = ?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ mensaje: "Transacción no encontrada" });
    res.json({ mensaje: "Transacción eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar transacción", error });
  }
};
