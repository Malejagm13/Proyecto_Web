import NavbarMenu from "../NavbarMenu/NavbarMenu";

function Reportes() {
    const ingresosTotales = 1500000;
    const egresosTotales = 500000;
    const balance = ingresosTotales - egresosTotales;

    return (
        <div>
            <NavbarMenu usuario="Emanuel" />

            <div style={{ textAlign: "center", marginTop: "30px" }}>
                <h2>Reportes Financieros</h2>
                <p>Historial financiero del usuario</p>

                <div style={{ marginTop: "20px" }}>
                    <p><strong>Ingresos Totales:</strong> ${ingresosTotales.toLocaleString()}</p>
                    <p><strong>Egresos Totales:</strong> ${egresosTotales.toLocaleString()}</p>
                    <p><strong>Balance:</strong> ${balance.toLocaleString()}</p>
                </div>
            </div>
        </div>
    );
}

export default Reportes;
