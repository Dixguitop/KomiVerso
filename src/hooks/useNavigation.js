import { useReducer, useCallback, useEffect, useRef, useState } from "react";
import { parseLocation, buildUrl, TAB_ROUTES } from "../utils/routes.js";
import { slugOf, idOfSlug, subscribeSlugs } from "../services/slugRegistry.js";
import { getMangaBySlug, getChapters } from "../services/mangaService.js";

const STACK_LIMIT = 30;
const TABS = new Set(["home", ...TAB_ROUTES]);
const withVisited = (visited, page) => (TABS.has(page) && !visited.has(page) ? new Set(visited).add(page) : visited);

// Qué parte del estado se guarda al salir de una pantalla (para volver atrás).
const snapshotOf = (s) => ({
  page: s.page, mangaId: s.mangaId, readerTarget: s.readerTarget, searchParam: s.searchParam,
  mangaSlug: s.mangaSlug, pendingChapter: s.pendingChapter,
});

// Estado derivado de una URL. Si el slug aún no se conoce, queda "pendiente" y se resuelve contra la API.
function fromLocation(loc) {
  const base = { page: loc.page, mangaId: null, mangaSlug: null, pendingChapter: null, readerTarget: null, searchParam: null };
  if (loc.page === "search") return { ...base, searchParam: loc.searchParam || null };
  if (loc.page === "manga" || loc.page === "reader") {
    if (loc.legacyId) return { ...base, mangaId: loc.legacyId };
    const known = idOfSlug(loc.slug);
    if (loc.page === "manga" && known) return { ...base, mangaId: known };
    return { ...base, mangaSlug: loc.slug, pendingChapter: loc.chapter || null };
  }
  return base;
}

function initialState() {
  const base = fromLocation(parseLocation(window.location.pathname, window.location.search));
  return { ...base, slugHint: null, stack: [], seq: 0, visited: withVisited(new Set(), base.page) };
}

function reducer(state, action) {
  switch (action.type) {
    case "navigate": {
      const { page, arg } = action;
      let { mangaId, readerTarget, searchParam, visited } = state;
      if (page === "manga") mangaId = arg;
      else if (page === "reader") { readerTarget = arg; mangaId = arg?.mangaId ?? mangaId; }
      else {
        visited = withVisited(visited, page);
        if (page === "search") searchParam = arg || null;
      }
      const unchanged = state.page === page && !state.mangaSlug
        && (page !== "manga" || state.mangaId === mangaId)
        && (page !== "reader" || state.readerTarget?.chapterId === readerTarget?.chapterId);
      const stack = unchanged ? state.stack : [...state.stack.slice(-(STACK_LIMIT - 1)), snapshotOf(state)];
      return {
        page, mangaId, readerTarget, searchParam, visited, stack,
        mangaSlug: null, pendingChapter: null, slugHint: null, seq: unchanged ? state.seq : state.seq + 1,
      };
    }
    case "pop": {
      const { delta, loc } = action;
      if (delta > 0 && state.stack.length >= delta) {
        const snap = state.stack[state.stack.length - delta];
        return { ...state, ...snap, slugHint: null, stack: state.stack.slice(0, -delta), visited: withVisited(state.visited, snap.page) };
      }
      const base = fromLocation(loc);
      const stack = delta < 0 ? [...state.stack.slice(-(STACK_LIMIT - 1)), snapshotOf(state)] : state.stack;
      return { ...state, ...base, slugHint: null, stack, visited: withVisited(state.visited, base.page) };
    }
    case "resolved": // el slug de la URL ya tiene id (y, si procede, capítulo)
      return {
        ...state, mangaSlug: null, pendingChapter: null, mangaId: action.mangaId, slugHint: action.slug || null,
        readerTarget: action.readerTarget || null, page: action.readerTarget ? "reader" : "manga",
      };
    case "notfound":
      return { ...state, page: "notfound", mangaSlug: null, pendingChapter: null };
    default:
      return state;
  }
}

export function useNavigation() {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const [, bump] = useReducer((n) => n + 1, 0);
  const [resolveError, setResolveError] = useState(false);
  const [retry, setRetry] = useState(0);
  const nRef = useRef(window.history.state?.n ?? 0);
  const seqRef = useRef(0);

  // Cuando se descubre el slug de una obra, la URL se actualiza.
  useEffect(() => subscribeSlugs(bump), []);

  // Estado -> URL (push si hubo navegación nueva, replace si solo se completa/corrige la URL).
  useEffect(() => {
    if (state.mangaSlug && state.mangaId == null) { seqRef.current = state.seq; return; }
    const url = buildUrl(state, slugOf);
    const pushed = state.seq !== seqRef.current;
    seqRef.current = state.seq;
    if (!url) return;
    const [path, query = ""] = url.split("?");
    const sameSearch = state.page !== "search" || window.location.search === (query ? `?${query}` : "");
    if (window.location.pathname === path && sameSearch) {
      if (window.history.state?.n == null) window.history.replaceState({ n: nRef.current }, "");
      return;
    }
    if (pushed) {
      nRef.current += 1;
      window.history.pushState({ n: nRef.current }, "", url);
    } else {
      window.history.replaceState({ n: nRef.current }, "", url);
    }
  });

  // Botones atrás/adelante del navegador.
  useEffect(() => {
    const onPop = (e) => {
      const newN = e.state?.n ?? 0;
      const delta = nRef.current - newN;
      nRef.current = newN;
      dispatch({ type: "pop", delta, loc: parseLocation(window.location.pathname, window.location.search) });
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Resolver /:slug (y /:slug/capitulo-N) abiertos directamente desde un enlace.
  const { mangaSlug, pendingChapter } = state;
  useEffect(() => {
    if (!mangaSlug) return;
    let active = true;
    setResolveError(false);
    (async () => {
      try {
        const manga = await getMangaBySlug(mangaSlug);
        if (!active) return;
        let readerTarget = null;
        if (pendingChapter) {
          const chapters = await getChapters(manga.id);
          const wanted = String(pendingChapter);
          const found = chapters.find((c) => String(c.chapter) === wanted)
            || chapters.find((c) => Number(c.chapter) === Number(wanted) && wanted !== "");
          if (found) readerTarget = { mangaId: manga.id, chapterId: found.id, mangaTitle: manga.title, cover: manga.cover };
        }
        if (active) dispatch({ type: "resolved", mangaId: manga.id, readerTarget, slug: manga.slug || mangaSlug });
      } catch (err) {
        if (!active) return;
        if (err?.status === 404) dispatch({ type: "notfound" });
        else setResolveError(true);
      }
    })();
    return () => { active = false; };
  }, [mangaSlug, pendingChapter, retry]);

  const nav = useCallback((page, arg) => {
    dispatch({ type: "navigate", page, arg });
    window.scrollTo(0, 0);
  }, []);

  const stackLength = state.stack.length;
  const goBack = useCallback(() => {
    if (stackLength > 0) window.history.back();
  }, [stackLength]);

  const retryResolve = useCallback(() => setRetry((n) => n + 1), []);

  return {
    ...state, canGoBack: stackLength > 0, nav, goBack,
    resolving: Boolean(state.mangaSlug), resolveError, retryResolve,
  };
}
