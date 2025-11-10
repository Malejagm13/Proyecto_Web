import { pool } from "../config/db.js";
import bcrypt from "bcryptjs";

// Obtener todos los usuarios
export const getUsuarios = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM usuarios");
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener usuarios" });
  }
};

export const createUsuario = async (req, res) => {
  try {
    const { nombre, email, password, numero_cuenta, tipo, saldo } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO usuarios (nombre, email, contraseña, numero_cuenta, tipo, saldo) VALUES (?, ?, ?, ?, ?, ?)",
      [nombre, email, hashedPassword, numero_cuenta, tipo, saldo]
    );

    res.status(201).json({ message: "Usuario creado exitosamente" });
  } catch (error) {
    console.error("❌ Error al crear usuario:", error); // 👈 muestra el detalle real
    res.status(500).json({ message: "Error al crear usuario" });
  }
};


// Actualizar usuario
export const updateUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email } = req.body;

    await pool.query("UPDATE usuarios SET nombre = ?, email = ? WHERE id = ?", [
      nombre,
      email,
      id,
    ]);

    res.json({ message: "Usuario actualizado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al actualizar usuario" });
  }
};

// Eliminar usuario
export const deleteUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM usuarios WHERE id = ?", [id]);
    res.json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al eliminar usuario" });
  }
};

// Registrar usuario (para el formulario de registro)
export const registrarUsuario = async (req, res) => {
  try {
    const { nombre, email, password, numero_cuenta, tipo } = req.body;

    const [existingUser] = await pool.query(
      "SELECT * FROM usuarios WHERE email = ?",
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({ message: "El correo ya está registrado" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO usuarios (nombre, email, contraseña, numero_cuenta, tipo, saldo) VALUES (?, ?, ?, ?, ?, 0.00)",
      [nombre, email, hashedPassword, numero_cuenta, tipo]
    );

    res.status(201).json({ message: "Usuario registrado exitosamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al registrar usuario" });
  }
};

// Login de usuario
export const loginUsuario = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await pool.query("SELECT * FROM usuarios WHERE email = ?", [
      email,
    ]);

    if (rows.length === 0) {
      return res.status(401).json({ message: "Usuario no encontrado" });
    }

    const usuario = rows[0];
    const passwordValida = await bcrypt.compare(password, usuario.contraseña);

    if (!passwordValida) {
      return res.status(401).json({ message: "Contraseña incorrecta" });
    }

    res.json({
      message: "Inicio de sesión exitoso",
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        numero_cuenta: usuario.numero_cuenta,
        tipo: usuario.tipo,
        saldo: usuario.saldo,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al iniciar sesión" });
  }
};

