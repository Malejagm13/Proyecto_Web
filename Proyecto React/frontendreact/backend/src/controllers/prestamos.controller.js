import { pool } from "../config/db.js";


// Obtener todos los préstamos
export const getPrestamos = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM prestamos");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener préstamos", error });
  }
};

// Crear préstamo
export const createPrestamo = async (req, res) => {
  try {
    const { usuario_id, monto, plazo, estado } = req.body;
    const fecha_solicitud = new Date();

    const [result] = await pool.query(
      "INSERT INTO prestamos (usuario_id, monto, plazo, estado, fecha_solicitud) VALUES (?, ?, ?, ?, ?)",
      [usuario_id, monto, plazo, estado, fecha_solicitud]
    );

    res.status(201).json({ mensaje: "Préstamo creado correctamente", id: result.insertId });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear préstamo", error });
  }
};

// Actualizar préstamo
export const updatePrestamo = async (req, res) => {
  try {
    const { id } = req.params;
    const { monto, plazo, estado } = req.body;

    const [result] = await pool.query(
      "UPDATE prestamos SET monto = ?, plazo = ?, estado = ? WHERE id = ?",
      [monto, plazo, estado, id]
    );

    if (result.affectedRows === 0) return res.status(404).json({ mensaje: "Préstamo no encontrado" });
    res.json({ mensaje: "Préstamo actualizado correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar préstamo", error });
  }
};

// Eliminar préstamo
export const deletePrestamo = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query("DELETE FROM prestamos WHERE id = ?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ mensaje: "Préstamo no encontrado" });
    res.json({ mensaje: "Préstamo eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar préstamo", error });
  }
};
