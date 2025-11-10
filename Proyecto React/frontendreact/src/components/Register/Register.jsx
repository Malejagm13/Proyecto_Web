import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// URL base del backend
const API_URL = "http://localhost:4000/api";

export default function Register() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [tipo, setTipo] = useState("ahorros");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/usuarios/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          email,
          password: contraseña,
          numero_cuenta: Math.floor(100000000 + Math.random() * 900000000).toString(),
          tipo,
          saldo: 0,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Registro exitoso. Ahora puedes iniciar sesión.");
        navigate("/");
      } else {
        alert(`⚠️ ${data.message}`);
      }
    } catch (error) {
      console.error("Error al registrar usuario:", error);
      alert("❌ Error al conectar con el servidor");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ backgroundColor: "#f3f4f6" }}
    >
      <div className="card shadow-lg p-4" style={{ width: "400px", borderRadius: "15px" }}>
        <h2 className="text-center mb-3 text-primary">💳 Estebanquito</h2>
        <h5 className="text-center text-muted mb-4">Registro de usuario</h5>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Nombre completo"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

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

          <div className="mb-3">
            <select
              className="form-select"
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
            >
              <option value="ahorros">Cuenta de Ahorros</option>
              <option value="corriente">Cuenta Corriente</option>
            </select>
          </div>

          <button className="btn btn-success w-100" type="submit">
            Registrarse
          </button>

          <p className="text-center mt-3">
            ¿Ya tienes cuenta?{" "}
            <span
              style={{ color: "#007bff", cursor: "pointer" }}
              onClick={() => navigate("/")}
            >
              Inicia sesión
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}


