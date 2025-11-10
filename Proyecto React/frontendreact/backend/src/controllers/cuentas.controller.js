import { pool } from "../config/db.js";

// Obtener todas las cuentas
export const getCuentas = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM usuarios");
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener las cuentas:", error);
    res.status(500).json({ message: "Error al obtener las cuentas" });
  }
};

// Obtener una cuenta por ID
export const getCuentaById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query("SELECT * FROM usuarios WHERE id = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Cuenta no encontrada" });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error("Error al obtener la cuenta:", error);
    res.status(500).json({ message: "Error al obtener la cuenta" });
  }
};

// Crear una nueva cuenta
export const createCuenta = async (req, res) => {
  try {
    const { nombre, email, contraseña, numero_cuenta, tipo, saldo } = req.body;
    const [result] = await pool.query(
      "INSERT INTO usuarios (nombre, email, contraseña, numero_cuenta, tipo, saldo) VALUES (?, ?, ?, ?, ?, ?)",
      [nombre, email, contraseña, numero_cuenta, tipo, saldo]
    );
    res.status(201).json({ id: result.insertId, nombre, email, numero_cuenta, tipo, saldo });
  } catch (error) {
    console.error("Error al crear la cuenta:", error);
    res.status(500).json({ message: "Error al crear la cuenta" });
  }
};

// Actualizar una cuenta
export const updateCuenta = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, tipo, saldo } = req.body;
    const [result] = await pool.query(
      "UPDATE usuarios SET nombre = ?, email = ?, tipo = ?, saldo = ? WHERE id = ?",
      [nombre, email, tipo, saldo, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Cuenta no encontrada" });
    }

    res.json({ message: "Cuenta actualizada correctamente" });
  } catch (error) {
    console.error("Error al actualizar la cuenta:", error);
    res.status(500).json({ message: "Error al actualizar la cuenta" });
  }
};

// Eliminar una cuenta
export const deleteCuenta = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await pool.query("DELETE FROM usuarios WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Cuenta no encontrada" });
    }

    res.json({ message: "Cuenta eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar la cuenta:", error);
    res.status(500).json({ message: "Error al eliminar la cuenta" });
  }
};
