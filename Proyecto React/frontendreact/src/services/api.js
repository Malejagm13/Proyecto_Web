const API_URL = "http://localhost:4000/api";

export async function getTransacciones() {
  const res = await fetch(`${API_URL}/transacciones`);
  return res.json();
}

export async function createTransaccion(data) {
  const res = await fetch(`${API_URL}/transacciones`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteTransaccion(id) {
  const res = await fetch(`${API_URL}/transacciones/${id}`, {
    method: "DELETE",
  });
  return res.json();
}

export default API_URL;
