// Vercel Cron: dispara la sincronización diaria en el backend (que es quien
// tiene la base de datos y puede ejecutar tareas largas).
// Requiere CRON_SECRET (mismo valor en Vercel y en el servidor).
const API_URL = (process.env.SYNC_API_URL || process.env.VITE_API_URL || "https://komiverso-server.onrender.com/api").replace(/\/+$/, "");

export default async function handler(req, res) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.authorization !== `Bearer ${secret}`) {
    res.statusCode = 401;
    return res.json({ error: "No autorizado" });
  }
  // ?mode=full -> revisión completa (cron semanal); por defecto, lote inteligente (diario).
  const mode = new URL(req.url, "https://x").searchParams.get("mode") === "full" ? "full" : "smart";
  try {
    // El servidor gratuito puede tardar en despertar: se da hasta 55 s.
    const r = await fetch(`${API_URL}/admin/sync/all`, {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
      body: JSON.stringify({ mode }),
      signal: AbortSignal.timeout(55_000),
    });
    const body = await r.json().catch(() => ({}));
    // 409 = ya había una sincronización en curso: no es un fallo.
    res.statusCode = r.ok || r.status === 409 ? 200 : 502;
    return res.json({ upstreamStatus: r.status, ...body });
  } catch (err) {
    res.statusCode = 502;
    return res.json({ error: `No se pudo contactar con el servidor: ${err.message}` });
  }
}
