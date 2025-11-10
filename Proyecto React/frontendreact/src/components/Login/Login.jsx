import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// URL base del backend
const API_URL = "http://localhost:4000/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [contraseña, setContraseña] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/usuarios/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: contraseña }),
      });

      const data = await res.json();

      if (res.ok) {
        alert(`✅ Bienvenido, ${data.usuario?.nombre || "Usuario"}`);
        navigate("/gestion-cuentas");
      } else {
        alert(`⚠️ ${data.message}`);
      }
    } catch (error) {
      console.error("Error al iniciar sesión:", error);
      alert("❌ Error al conectar con el servidor");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ backgroundColor: "#f3f4f6" }}
    >
      <div className="card shadow-lg p-4" style={{ width: "380px", borderRadius: "15px" }}>
        <h2 className="text-center mb-4 text-primary">💳 Estebanquito</h2>
        <h5 className="text-center text-muted mb-4">Iniciar sesión</h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Contraseña"
              value={contraseña}
              onChange={(e) => setContraseña(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary w-100" type="submit">
            Ingresar
          </button>

          <p className="text-center mt-3">
            ¿No tienes cuenta?{" "}
            <span
              style={{ color: "#007bff", cursor: "pointer" }}
              onClick={() => navigate("/register")}
            >
              Regístrate aquí
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
