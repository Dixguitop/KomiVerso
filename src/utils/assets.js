import { API_URL } from "../constants/api.js";

export function resolveAssetUrl(src) {
  if (!src) return src;
  if (src.startsWith("/api/")) return `${API_URL}${src.slice(4)}`;
  return src;
}
