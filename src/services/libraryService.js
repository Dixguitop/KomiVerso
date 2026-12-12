import { apiJson, authHeaders } from "./api.js";
import { readStorage, writeStorage } from "./storageService.js";
import { EMPTY_LIBRARY, STATUS_LISTS } from "../constants/library.js";

// Garantiza que existan todas las listas (datos guardados antes de añadir "planeados").
export function normalizeLibrary(data) {
  const out = { ...EMPTY_LIBRARY };
  for (const key of ["favoritos", ...STATUS_LISTS]) out[key] = Array.isArray(data?.[key]) ? data[key] : [];
  return out;
}

function toMangaPayload(manga) {
  return { mangaId: manga.id, titulo: manga.title, cover: manga.cover };
}

async function authed(path, opts = {}) {
  const headers = await authHeaders();
  if (!headers.Authorization) throw new Error("Sin sesión");
  return apiJson(path, { ...opts, headers });
}

export async function fetchRemoteLibrary() {
  return normalizeLibrary(await authed("/listas/biblioteca"));
}

export async function fetchLocalLibrary(email) {
  const local = await readStorage(`library:${email}`, true);
  return local ? normalizeLibrary(local) : null;
}

export function saveLocalLibrary(email, library) {
  return writeStorage(`library:${email}`, library, true);
}

export function setRemoteStatus(email, manga, listKey) {
  return authed("/listas/estado", {
    method: "POST",
    body: JSON.stringify({ ...toMangaPayload(manga), estado: listKey || null }),
  });
}

export function toggleRemoteFavorite(email, manga, favorito) {
  return authed("/listas/favorito", {
    method: "POST",
    body: JSON.stringify({ ...toMangaPayload(manga), favorito }),
  });
}

// Sube a la cuenta lo que solo existía en el dispositivo (una vez por usuario; no sobrescribe nada).
export async function migrateLocalLibrary(email) {
  const flag = `library-migrated:${email}`;
  if (await readStorage(flag, true)) return false;
  const local = await fetchLocalLibrary(email);
  const hasItems = local && Object.values(local).some(list => list.length);
  if (hasItems) await authed("/listas/importar", { method: "POST", body: JSON.stringify({ biblioteca: local }) });
  await writeStorage(flag, true, true);
  return Boolean(hasItems);
}
