import { STATUS_LABELS } from "../constants/catalog.js";

export function statusLabel(status) {
  return STATUS_LABELS[status] || status;
}

export function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  const today = new Date();
  const diffDays = Math.floor((today - d) / 86400000);
  if (diffDays === 0) return "Hoy";
  if (diffDays === 1) return "Ayer";
  return d.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit", year: d.getFullYear() !== today.getFullYear() ? "numeric" : undefined });
}
