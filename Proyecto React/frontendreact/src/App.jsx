import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Login from "./components/Login/Login";
import Register from "./components/Register/Register";
import GestionCuentas from "./components/GestionCuentas/GestionCuentas";
import Transacciones from "./components/Transacciones/Transacciones";
import Prestamos from "./components/Prestamos/Prestamos";
import Reportes from "./components/Reportes/Reportes";
import Dashboard from "./components/Dashboard/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/gestion-cuentas" element={<GestionCuentas />} />
        <Route path="/transacciones" element={<Transacciones />} />
        <Route path="/prestamos" element={<Prestamos />} />
        <Route path="/reportes" element={<Reportes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

