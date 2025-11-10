import express from "express";
import cors from "cors";

// Importar rutas
import usuariosRoutes from "./routes/usuarios.routes.js";
import cuentasRoutes from "./routes/cuentas.routes.js";
import transaccionesRoutes from "./routes/transacciones.routes.js";
import prestamosRoutes from "./routes/prestamos.routes.js";

const app = express();

// Middlewares
app.use(cors({
  origin: "http://localhost:5173", // 🔹 permite peticiones desde el frontend
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

// Rutas principales
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/cuentas", cuentasRoutes);
app.use("/api/transacciones", transaccionesRoutes);
app.use("/api/prestamos", prestamosRoutes);

export default app;
