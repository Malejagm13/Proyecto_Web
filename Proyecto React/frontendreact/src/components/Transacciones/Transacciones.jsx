import React, { useEffect, useState } from "react";
import { getTransacciones, createTransaccion, deleteTransaccion } from "../../services/api.js";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Transacciones() {
  const [transacciones, setTransacciones] = useState([]);
  const [cuentaId, setCuentaId] = useState("");
  const [tipo, setTipo] = useState("depósito");
  const [monto, setMonto] = useState("");

  // Cargar transacciones
  useEffect(() => {
    cargarTransacciones();
  }, []);

  const cargarTransacciones = async () => {
    try {
      const data = await getTransacciones();
      setTransacciones(data);
    } catch (error) {
      console.error("Error al obtener transacciones:", error);
    }
  };

  // Crear nueva transacción
  const handleAgregar = async (e) => {
    e.preventDefault();
    if (!cuentaId || !monto) {
      alert("Por favor completa todos los campos");
      return;
    }

    try {
      await createTransaccion({ cuenta_id: cuentaId, tipo, monto });
      setCuentaId("");
      setMonto("");
      cargarTransacciones();
    } catch (error) {
      alert("Error al agregar transacción");
      console.error(error);
    }
  };

  // Eliminar transacción
  const handleEliminar = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar esta transacción?")) {
      try {
        await deleteTransaccion(id);
        cargarTransacciones();
      } catch (error) {
        alert("Error al eliminar transacción");
      }
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center text-primary mb-4">💸 Transacciones</h2>

      {/* Formulario */}
      <form
        className="d-flex justify-content-center align-items-center gap-2 mb-4"
        onSubmit={handleAgregar}
      >
        <input
          type="text"
          placeholder="Cuenta ID"
          className="form-control w-25"
          value={cuentaId}
          onChange={(e) => setCuentaId(e.target.value)}
        />

        <select
          className="form-select w-25"
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >
          <option value="depósito">Depósito</option>
          <option value="retiro">Retiro</option>
          <option value="transferencia">Transferencia</option>
        </select>

        <input
          type="number"
          placeholder="Monto"
          className="form-control w-25"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
        />

        <button type="submit" className="btn btn-success">
          Agregar
        </button>
      </form>

      {/* Tabla de transacciones */}
      <div className="card shadow-lg p-3">
        {transacciones.length === 0 ? (
          <p className="text-center text-muted">No hay transacciones registradas</p>
        ) : (
          <table className="table table-hover align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>Cuenta ID</th>
                <th>Tipo</th>
                <th>Monto</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {transacciones.map((t) => (
                <tr key={t.id}>
                  <td>{t.id}</td>
                  <td>{t.cuenta_id}</td>
                  <td>
                    <span
                      className={`badge ${
                        t.tipo === "retiro"
                          ? "bg-danger"
                          : t.tipo === "transferencia"
                          ? "bg-warning text-dark"
                          : "bg-success"
                      }`}
                    >
                      {t.tipo}
                    </span>
                  </td>
                  <td>${parseFloat(t.monto).toFixed(2)}</td>
                  <td>
                    <button
                      onClick={() => handleEliminar(t.id)}
                      className="btn btn-outline-danger btn-sm"
                    >
                      ❌ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}


