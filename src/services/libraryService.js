import { apiJson } from "./api.js";
import { readStorage, writeStorage } from "./storageService.js";

function toMangaPayload(manga) {
  return { id: manga.id, title: manga.title, cover: manga.cover };
}

export async function fetchRemoteLibrary(email) {
  const data = await apiJson(`/library/${encodeURIComponent(email)}`);
  return {
    favoritos: data.favoritos || [],
    leyendo: data.leyendo || [],
    completados: data.completados || [],
    pendientes: data.pendientes || [],
    pausados: data.pausados || [],
    abandonados: data.abandonados || [],
  };
}

export function fetchLocalLibrary(email) {
  return readStorage(`library:${email}`, true);
}

export function saveLocalLibrary(email, library) {
  return writeStorage(`library:${email}`, library, true);
}

export function setRemoteStatus(email, manga, listKey) {
  return apiJson("/library/set-status", {
    method: "POST",
    body: JSON.stringify({ email, manga: toMangaPayload(manga), listKey }),
  });
}

export function toggleRemoteFavorite(email, manga) {
  return apiJson("/library/toggle-favorite", {
    method: "POST",
    body: JSON.stringify({ email, manga: toMangaPayload(manga) }),
  });
}
