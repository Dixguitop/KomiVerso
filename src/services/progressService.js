import { apiJson, authHeaders } from "./api.js";

export async function markChapterRead(mangaId, chapterId) {
  const headers = await authHeaders();
  if (!headers.Authorization) return;
  try {
    await apiJson("/progreso", {
      method: "POST",
      headers,
      body: JSON.stringify({ mangaId, chapterId }),
    });
  } catch (e) {
    console.warn("No se pudo marcar el capítulo como leído:", e);
  }
}

export async function getReadChapters(mangaId) {
  const headers = await authHeaders();
  if (!headers.Authorization) return [];
  try {
    return await apiJson(`/progreso/${encodeURIComponent(mangaId)}`, { headers });
  } catch {
    return [];
  }
}

export async function markChaptersBatch(mangaId, chapterIds, leido = true) {
  const headers = await authHeaders();
  if (!headers.Authorization) return false;
  try {
    await apiJson("/progreso/lote", {
      method: "POST",
      headers,
      body: JSON.stringify({ mangaId, chapterIds, leido }),
    });
    return true;
  } catch (e) {
    console.warn("No se pudo actualizar el lote de capítulos:", e);
    return false;
  }
}
