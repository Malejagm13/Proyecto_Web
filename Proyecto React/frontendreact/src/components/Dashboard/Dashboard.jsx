import React from "react";
import NavbarMenu from "../NavbarMenu/NavbarMenu";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <NavbarMenu />

      <div className="dashboard-content">
        <h1>🏦 Bienvenido a Estebanquito</h1>
        <p>Selecciona una opción para gestionar tu cuenta:</p>

        <div className="dashboard-buttons">
          <button onClick={() => navigate("/gestion-cuentas")}>💳 Gestión de Cuentas</button>
          <button onClick={() => navigate("/transacciones")}>💸 Transacciones</button>
          <button onClick={() => navigate("/prestamos")}>📄 Préstamos</button>
          <button onClick={() => navigate("/reportes")}>📊 Reportes</button>
        </div>
      </div>
    </div>
  );
}

