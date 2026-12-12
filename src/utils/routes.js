// Traducción URL <-> estado de navegación. Sin dependencias.
export const TAB_ROUTES = ["search", "library", "calendar", "profile"];
// Segmentos que un slug de obra nunca puede ocupar (el backend los evita al crear slugs).
export const RESERVED = new Set([...TAB_ROUTES, "admin", "obra", "api", "assets"]);

const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;
const CHAPTER_PREFIX = "capitulo-";

export function chapterNumFromId(mangaId, chapterId) {
  const id = String(chapterId || "");
  const prefix = `${mangaId}-`;
  const rest = id.startsWith(prefix) ? id.slice(prefix.length) : id.slice(id.lastIndexOf("-") + 1);
  return rest.replace(/-[a-z]{2}-\d+$/i, "");
}

export function parseLocation(pathname, search = "") {
  const parts = String(pathname || "/").split("/").filter(Boolean).map((p) => {
    try { return decodeURIComponent(p); } catch { return p; }
  });
  if (parts.length === 0) return { page: "home" };

  const first = parts[0].toLowerCase();
  if (parts.length === 1 && TAB_ROUTES.includes(first)) {
    if (first === "search") {
      const q = new URLSearchParams(search);
      const param = {};
      for (const key of ["q", "origin", "sort"]) if (q.get(key)) param[key] = q.get(key);
      return { page: "search", searchParam: Object.keys(param).length ? param : null };
    }
    return { page: first };
  }
  if (parts.length === 1 && first === "admin") return { page: "admin" };
  if (first === "obra" && parts.length === 2) return { page: "manga", legacyId: parts[1] };

  if (!RESERVED.has(first) && SLUG_RE.test(first)) {
    if (parts.length === 1) return { page: "manga", slug: first };
    if (parts.length === 2 && parts[1].startsWith(CHAPTER_PREFIX) && parts[1].length > CHAPTER_PREFIX.length) {
      return { page: "reader", slug: first, chapter: parts[1].slice(CHAPTER_PREFIX.length) };
    }
  }
  return { page: "notfound" };
}

export function buildUrl(state, slugOf) {
  const { page } = state;
  // slugHint: el slug con el que se abrió el enlace; evita caer a /obra/<id> si el registro aún no lo tiene.
  const slug = state.mangaId != null ? (slugOf(state.mangaId) || state.slugHint || null) : state.mangaSlug;
  const base = slug ? `/${slug}` : state.mangaId != null ? `/obra/${encodeURIComponent(state.mangaId)}` : null;
  switch (page) {
    case "home": return "/";
    case "search": {
      const q = new URLSearchParams();
      for (const key of ["q", "origin", "sort"]) if (state.searchParam?.[key]) q.set(key, state.searchParam[key]);
      const qs = q.toString();
      return `/search${qs ? `?${qs}` : ""}`;
    }
    case "library": case "calendar": case "profile": case "admin": return `/${page}`;
    case "manga": return base;
    case "reader": {
      if (!base) return null;
      const num = state.readerTarget ? chapterNumFromId(state.mangaId, state.readerTarget.chapterId) : state.pendingChapter;
      return num ? `${base}/${CHAPTER_PREFIX}${encodeURIComponent(num)}` : base;
    }
    default: return null;
  }
}
