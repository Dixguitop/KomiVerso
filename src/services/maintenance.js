// Modo mantenimiento. Se activa de dos maneras (sin tocar el backend):
//  1) VITE_MAINTENANCE=true en las variables de entorno de Vercel (y redesplegar).
//  2) Si la API responde 503 con { "maintenance": true } (o la cabecera X-Maintenance: 1).
// Un 503 normal (p. ej. Render arrancando) NO se considera mantenimiento.
export const MAINTENANCE_EVENT = "lyria:maintenance";

export const isMaintenanceForced = () => import.meta.env.VITE_MAINTENANCE === "true";

export function reportMaintenance(res, body) {
  if (res?.status !== 503) return;
  if (body?.maintenance === true || res.headers?.get?.("x-maintenance")) {
    window.dispatchEvent(new CustomEvent(MAINTENANCE_EVENT));
  }
}
