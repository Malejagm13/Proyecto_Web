export const usuarios = [
  { id: 1, nombre: "María", correo: "maria@banco.com" },
  { id: 2, nombre: "Juan", correo: "juan@banco.com" },
];

export const cuentas = [
  { id: 1, usuarioId: 1, tipo: "Ahorros", saldo: 2500 },
  { id: 2, usuarioId: 2, tipo: "Corriente", saldo: 1200 },
];

export const transacciones = [
  { id: 1, cuentaId: 1, tipo: "Depósito", monto: 300 },
  { id: 2, cuentaId: 2, tipo: "Retiro", monto: 100 },
];

export const prestamos = [
  { id: 1, usuarioId: 1, monto: 5000, estado: "Aprobado" },
  { id: 2, usuarioId: 2, monto: 2000, estado: "Pendiente" },
];
