import { apiJson, authHeaders } from "./api.js";
import { readStorage, writeStorage } from "./storageService.js";

function toSessionUser(usuario) {
  return {
    ...usuario,
    email: usuario.correo,
    username: usuario.username || usuario.correo.split("@")[0],
  };
}

export function loadSession() {
  return readStorage("session");
}

export function saveSession(token, user) {
  return writeStorage("session", { token, user });
}

export function clearSession() {
  return writeStorage("session", null);
}

export async function fetchCurrentUser(token) {
  const data = await apiJson("/auth/me", { headers: { Authorization: `Bearer ${token}` } });
  return toSessionUser(data.usuario);
}

export function requestLoginCode(correo) {
  return apiJson("/auth/solicitar-codigo", {
    method: "POST",
    body: JSON.stringify({ correo: correo.trim().toLowerCase() }),
  });
}

export async function verifyLoginCode(correo, codigo) {
  const data = await apiJson("/auth/verificar-codigo", {
    method: "POST",
    body: JSON.stringify({ correo: correo.trim().toLowerCase(), codigo }),
  });
  return { token: data.token, user: toSessionUser(data.usuario) };
}

export async function updateRemoteProfile(patch) {
  const data = await apiJson("/auth/profile", {
    method: "PATCH",
    headers: { ...(await authHeaders()) },
    body: JSON.stringify(patch),
  });
  return toSessionUser(data.usuario);
}
