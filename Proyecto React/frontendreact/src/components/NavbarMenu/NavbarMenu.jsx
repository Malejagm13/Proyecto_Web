import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { Navbar, Nav, Container, Button } from "react-bootstrap";

export default function NavbarMenu() {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("¿Seguro que deseas cerrar sesión?")) {
      navigate("/");
    }
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/dashboard">
          🏦 Estebanquito
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/gestion-cuentas">Cuentas</Nav.Link>
            <Nav.Link as={Link} to="/transacciones">Transacciones</Nav.Link>
            <Nav.Link as={Link} to="/prestamos">Préstamos</Nav.Link>
            <Nav.Link as={Link} to="/reportes">Reportes</Nav.Link>
          </Nav>
          <Button variant="outline-light" onClick={handleLogout}>
            Cerrar sesión
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}


