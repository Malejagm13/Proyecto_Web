import { useLocation } from "react-router";
import "./GestionCuentas.css";
import NavbarMenu from "../NavbarMenu/NavbarMenu";

function GestionCuentas() {
    const { state } = useLocation();
    const usuario = state?.user || "Invitado";

    const cuenta = {
        numeroCuenta: "1234-5678-9012",
        saldo: 2450000,
        tipo: "Cuenta de ahorros",
    };

    const transacciones = [
        { id: 1, tipo: "Depósito", monto: 500000, fecha: "2025-10-10" },
        { id: 2, tipo: "Retiro", monto: 200000, fecha: "2025-10-12" },
        { id: 3, tipo: "Transferencia", monto: 150000, fecha: "2025-10-15" },
    ];

    return (
        <div className="gestion-container">
            <NavbarMenu usuario={usuario} />

            <div className="cuenta">
                <h3>Detalles de Cuenta</h3>
                <p><strong>Número:</strong> {cuenta.numeroCuenta}</p>
                <p><strong>Tipo:</strong> {cuenta.tipo}</p>
                <p><strong>Saldo:</strong> ${cuenta.saldo.toLocaleString()}</p>
            </div>

            <div className="transacciones">
                <h3>Historial de Transacciones</h3>
                <table className="table table-striped mt-3">
                    <thead className="table-primary">
                        <tr>
                            <th>Tipo</th>
                            <th>Monto</th>
                            <th>Fecha</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transacciones.map((t) => (
                            <tr key={t.id}>
                                <td>{t.tipo}</td>
                                <td>${t.monto.toLocaleString()}</td>
                                <td>{t.fecha}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default GestionCuentas;
