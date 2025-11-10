import { Router } from "express";
import { getTransacciones, createTransaccion, updateTransaccion, deleteTransaccion } from "../controllers/transacciones.controller.js";

const router = Router();

router.get("/", getTransacciones);
router.post("/", createTransaccion);
router.put("/:id", updateTransaccion);
router.delete("/:id", deleteTransaccion);

export default router;
