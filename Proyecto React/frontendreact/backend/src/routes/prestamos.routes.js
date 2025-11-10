import { Router } from "express";
import { getPrestamos, createPrestamo, updatePrestamo, deletePrestamo } from "../controllers/prestamos.controller.js";

const router = Router();

router.get("/", getPrestamos);
router.post("/", createPrestamo);
router.put("/:id", updatePrestamo);
router.delete("/:id", deletePrestamo);

export default router;
