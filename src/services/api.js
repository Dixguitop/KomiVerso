import { API_URL } from "../constants/api.js";
import { readStorage } from "./storageService.js";
import { reportMaintenance } from "./maintenance.js";

export async function apiJson(path, opts = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...opts,
    headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  reportMaintenance(res, data);
  if (!res.ok) {
    const err = new Error(data.error || `Error ${res.status}`);
    err.data = data;
    err.status = res.status;
    throw err;
  }
  return data;
}

export async function authHeaders() {
  const session = await readStorage("session");
  return session?.token ? { Authorization: `Bearer ${session.token}` } : {};
}
