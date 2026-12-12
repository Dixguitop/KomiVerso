import { apiJson, authHeaders } from "./api.js";

function query(days) {
  return `?tz=${new Date().getTimezoneOffset()}&dias=${days}`;
}

export async function fetchProfileSummary(days = 30) {
  return apiJson(`/perfil/resumen${query(days)}`, { headers: await authHeaders() });
}

// Desbloquea lo ya cumplido (según la base de datos) y devuelve el resumen actualizado.
export async function syncProfile(days = 30) {
  return apiJson(`/perfil/sincronizar${query(days)}`, { method: "POST", headers: await authHeaders() });
}
