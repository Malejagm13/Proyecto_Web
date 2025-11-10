import NavbarMenu from "../NavbarMenu/NavbarMenu";

function Prestamos() {
    const solicitarPrestamo = () => {
        alert("Préstamo solicitado correctamente y reflejado en la cuenta 💸");
    };

    return (
        <div>
            <NavbarMenu usuario="Emanuel" />

            <div style={{ textAlign: "center", marginTop: "30px" }}>
                <h2>Solicitudes de Préstamos</h2>
                <p>Solicita un préstamo que se refleje de inmediato en tu cuenta.</p>

                <button onClick={solicitarPrestamo}>Solicitar Préstamo</button>
            </div>
        </div>
    );
}

export default Prestamos;
