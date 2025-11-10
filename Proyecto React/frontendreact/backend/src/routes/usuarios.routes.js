import { Router } from "express";
import {
  getUsuarios,
  createUsuario,
  updateUsuario,
  deleteUsuario,
  registrarUsuario,
  loginUsuario
} from "../controllers/usuarios.controller.js";

const router = Router();

// Rutas CRUD
router.get("/", getUsuarios);
router.post("/", createUsuario);
router.put("/:id", updateUsuario);
router.delete("/:id", deleteUsuario);

// Rutas de autenticación
router.post("/register", registrarUsuario);
router.post("/login", loginUsuario);

export default router;
