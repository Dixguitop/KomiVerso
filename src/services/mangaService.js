import { API_URL } from "../constants/api.js";
import { GENRE_ID_TO_NAME } from "../constants/catalog.js";
import { registerSlug } from "./slugRegistry.js";
import { reportMaintenance } from "./maintenance.js";

// Cachés en memoria con caducidad: tras una sincronización, los datos nuevos
// aparecen en minutos sin tener que desactivar la caché (la app sigue rápida).
const CACHE_TTL_MS = 5 * 60 * 1000;
const mangaDetailCache = new Map();
const chaptersCache = new Map();

function readCache(map, key) {
  const hit = map.get(key);
  if (!hit) return undefined;
  if (Date.now() - hit.at > CACHE_TTL_MS) { map.delete(key); return undefined; }
  return hit.value;
}
const writeCache = (map, key, value) => map.set(key, { value, at: Date.now() });

export function clearMangaCaches() {
  mangaDetailCache.clear();
  chaptersCache.clear();
}

function mangaFromApi(m) {
  registerSlug(m.id, m.slug);
  return {
    id: m.id,
    slug: m.slug || null,
    title: m.title || "Sin título",
    altTitles: m.altTitles || [],
    synopsis: m.synopsis || "",
    status: m.status || "ongoing",
    year: m.year || null,
    demographic: m.demographic || null,
    origin: m.origin || m.tipo || null,
    tags: m.tags || m.categorias || [],
    lastVolume: m.lastVolume || null,
    lastChapter: m.lastChapter ?? null,
    contentRating: m.contentRating || null,
    author: m.author || "Desconocido",
    artist: m.artist || "Desconocido",
    coverFile: m.coverFile || null,
    cover: m.cover || null,
    coverLarge: m.coverLarge || m.cover || null,
    updatedAt: m.updatedAt || null,
    tipo: m.tipo || null,
    capitulos: m.capitulos || [],
  };
}

async function catalogFetch(path) {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) {
    let detail = "";
    try {
      const body = await res.json();
      detail = body?.detail || body?.error || "";
      reportMaintenance(res, body);
    } catch {
      detail = "";
    }
    const err = new Error(detail ? `Catalog error ${res.status}: ${detail}` : `Catalog error ${res.status}`);
    err.status = res.status;
    err.detail = detail;
    throw err;
  }
  return await res.json();
}

function resolveSort(params) {
  if (params["order[createdAt]"]) return "createdAt";
  if (params["order[rating]"]) return "rating";
  if (params["order[followedCount]"]) return "followedCount";
  if (params["order[latestUploadedChapter]"]) return "latestUploadedChapter";
  if (params["order[title]"]) return "title";
  return "latest";
}

export async function searchManga(params = {}) {
  const qs = new URLSearchParams();
  if (params.title) qs.set("title", params.title);

  const origin = params["originalLanguage[]"];
  if (origin) qs.set("origin", Array.isArray(origin) ? origin[0] : origin);

  if (params.type) qs.set("type", params.type);

  const status = params["status[]"];
  if (status) qs.set("status", Array.isArray(status) ? status.join(",") : status);

  const demographic = params["publicationDemographic[]"];
  if (demographic) qs.set("demographic", Array.isArray(demographic) ? demographic.join(",") : demographic);

  const genres = params["includedTags[]"];
  if (genres?.length) {
    const ids = Array.isArray(genres) ? genres : [genres];
    qs.set("genres", ids.map(id => GENRE_ID_TO_NAME[id] || id).join(","));
  }

  qs.set("limit", String(params.limit || 30));
  qs.set("sort", resolveSort(params));

  const data = await catalogFetch(`/manhwa?${qs.toString()}`);
  return { list: (data.data || []).map(mangaFromApi), total: data.total || 0 };
}

export async function getMangaById(id, forceRefresh = false) {
  const cacheKey = String(id);
  if (!forceRefresh) {
    const cached = readCache(mangaDetailCache, cacheKey);
    if (cached) return cached;
  }

  const data = await catalogFetch(`/manhwa/${encodeURIComponent(id)}`);
  const manga = mangaFromApi(data);
  writeCache(mangaDetailCache, cacheKey, manga);
  return manga;
}

export async function getMangaBySlug(slug) {
  const data = await catalogFetch(`/manhwa/slug/${encodeURIComponent(slug)}`);
  const manga = mangaFromApi(data);
  writeCache(mangaDetailCache, String(manga.id), manga);
  return manga;
}

function normalizeChapters(mangaId, rawChapters) {
  const seen = new Map();
  return rawChapters.map((c, i) => {
    const num = c.chapter ?? i;
    let cid = c.id != null ? String(c.id) : "";
    const broken = !cid || cid.includes("{") || /mangaId/i.test(cid) || /chapter\.chapter/i.test(cid);
    if (broken) cid = `${mangaId}-${num}`;
    const base = cid;
    const n = (seen.get(base) || 0) + 1;
    seen.set(base, n);
    if (n > 1) cid = `${base}-${c.lang || "x"}-${n}`;
    return {
      id: cid,
      chapter: num,
      title: c.title || "",
      lang: c.lang || "es",
      pages: c.pages || 0,
      publishAt: c.publishAt || null,
      readableAt: c.readableAt || null,
      group: c.group || "—",
      link: c.link || null,
    };
  });
}

export function getCachedChapters(mangaId) {
  return readCache(chaptersCache, String(mangaId));
}

export async function getChapters(mangaId, forceRefresh = false) {
  const cacheKey = String(mangaId);
  if (!forceRefresh) {
    const cached = readCache(chaptersCache, cacheKey);
    if (cached) return cached;
  }

  const data = await getMangaById(mangaId, forceRefresh);
  const chapters = normalizeChapters(mangaId, data.capitulos || []);
  writeCache(chaptersCache, cacheKey, chapters);
  return chapters;
}

export async function getChapterPages(chapterId) {
  const raw = String(chapterId);
  const m = raw.match(/^(.*)-(\d+)(?:-[a-z]{2}-\d+)?$/i);
  let mangaId, chapter;
  if (m) {
    mangaId = m[1];
    chapter = m[2];
  } else {
    const sep = raw.lastIndexOf("-");
    if (sep <= 0) throw new Error("ID de capítulo inválido");
    mangaId = raw.slice(0, sep);
    chapter = raw.slice(sep + 1).replace(/-[a-z]{2}-\d+$/i, "");
  }
  return await catalogFetch(`/manhwa/${encodeURIComponent(mangaId)}/chapter/${encodeURIComponent(chapter)}`);
}
