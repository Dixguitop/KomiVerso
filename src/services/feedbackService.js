import { apiJson, authHeaders } from "./api.js";

export async function sendSuggestion({ title, desc, help, lang }) {
  return apiJson("/feedback/suggestion", {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify({ title, desc, help, platform: "web", lang }),
  });
}

export async function sendReport({ text, lang }) {
  return apiJson("/feedback/report", {
    method: "POST",
    headers: await authHeaders(),
    body: JSON.stringify({ text, platform: "web", lang }),
  });
}
