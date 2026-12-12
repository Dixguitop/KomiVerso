// Sirve el index.html de la SPA para /:slug y /:slug/capitulo-N con metadatos
// específicos de la obra (título, descripción, Open Graph, Twitter, JSON-LD).
// Si algo falla, devuelve el index.html normal: la web nunca se rompe por SEO.
import { buildMeta, injectMeta, noindex } from "./_meta.js";

const API_URL = (process.env.VITE_API_URL || "https://komiverso-server.onrender.com/api").replace(/\/+$/, "");
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,119}$/;
let htmlCache = { value: null, at: 0 };

async function loadIndex(host) {
  if (htmlCache.value && Date.now() - htmlCache.at < 60_000) return htmlCache.value;
  const res = await fetch(`https://${host}/index.html`, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`index.html ${res.status}`);
  htmlCache = { value: await res.text(), at: Date.now() };
  return htmlCache.value;
}

export default async function handler(req, res) {
  const host = req.headers["x-forwarded-host"] || req.headers.host;
  const url = new URL(req.url, `https://${host}`);
  const path = url.searchParams.get("path") || "/";
  const parts = path.split("/").filter(Boolean);
  let html;
  try { html = await loadIndex(host); } catch {
    res.statusCode = 502;
    return res.end("KōmiVerso no está disponible ahora mismo.");
  }

  const slug = (parts[0] || "").toLowerCase();
  const chapterPart = parts[1] && parts[1].startsWith("capitulo-") ? decodeURIComponent(parts[1].slice(9)) : null;
  const validShape = SLUG_RE.test(slug) && (parts.length === 1 || (parts.length === 2 && chapterPart));

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  if (!validShape) {
    res.statusCode = 404;
    res.setHeader("Cache-Control", "public, s-maxage=60");
    return res.end(noindex(html));
  }

  try {
    const api = await fetch(`${API_URL}/manhwa/slug/${encodeURIComponent(slug)}`, { signal: AbortSignal.timeout(4000) });
    if (api.status === 404) {
      res.statusCode = 404;
      res.setHeader("Cache-Control", "public, s-maxage=60");
      return res.end(noindex(html));
    }
    if (!api.ok) throw new Error(`api ${api.status}`);
    const manga = await api.json();
    const meta = buildMeta({
      manga: { ...manga, slug: manga.slug || slug },
      siteUrl: `https://${host}`,
      apiOrigin: new URL(API_URL).origin,
      chapter: chapterPart,
    });
    res.statusCode = 200;
    // La caché del borde se renueva sola; tras una sincronización los metadatos se actualizan en ≤ 5 min.
    res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=3600");
    return res.end(injectMeta(html, meta));
  } catch {
    // API caída o dormida: HTML genérico (la SPA resuelve la obra en el navegador) y sin caché larga.
    res.statusCode = 200;
    res.setHeader("Cache-Control", "public, s-maxage=30");
    return res.end(html);
  }
}
