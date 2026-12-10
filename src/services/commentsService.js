import { apiJson, authHeaders } from "./api.js";

export function fetchComments(mangaId, chapterId) {
  const qs = chapterId ? `?chapterId=${encodeURIComponent(chapterId)}` : "";
  return apiJson(`/comentarios/${mangaId}${qs}`);
}

export async function postComment({ mangaId, chapterId, texto, spoiler, parentId }) {
  return apiJson("/comentarios", {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify({ mangaId, chapterId: chapterId || null, texto, spoiler, parentId }),
  });
}

export async function deleteComment(id) {
  return apiJson(`/comentarios/${id}`, { method: "DELETE", headers: await authHeaders() });
}
