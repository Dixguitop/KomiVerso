import { useState, useRef, useEffect, useCallback } from "react";
import { markChaptersBatch } from "../services/progressService.js";
import { LIST_LABEL } from "../constants/libraryMeta.js";

const LONG_PRESS_MS = 450;
const MOVE_TOLERANCE_PX = 8;
const GHOST_CLICK_MS = 600;

/**
 * Selección múltiple de capítulos.
 * - Pulsación prolongada con Pointer Events (ratón, táctil y lápiz). Se cancela si el dedo se mueve,
 *   si la página se desplaza o si el navegador toma el gesto (pointercancel).
 * - Cada capítulo recuerda a qué obra pertenece (`chapter.mangaId ?? mangaId`): las acciones de lectura
 *   y de listas se agrupan por obra, de modo que nunca se mezclan identificadores de obras distintas.
 */
export function useChapterSelection({ mangaId, requireAuth, openChapter, setReadChapters, orderedIds = [], resolveManga, library, notify }) {
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState([]);
  const [busy, setBusy] = useState(false);

  const owners = useRef(new Map()); // chapterId -> mangaId
  const timer = useRef(null);
  const press = useRef({ x: 0, y: 0, type: "mouse" });
  const suppressUntil = useRef(0);
  const lastToggled = useRef(null);
  const orderedRef = useRef(orderedIds);
  orderedRef.current = orderedIds;

  const ownerOf = useCallback((chapter) => String(chapter.mangaId ?? mangaId), [mangaId]);

  const clearPress = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = null;
    window.removeEventListener("scroll", clearPress, true);
  }, []);

  const exitSelection = useCallback(() => {
    clearPress();
    owners.current.clear();
    lastToggled.current = null;
    setSelectMode(false);
    setSelected([]);
  }, [clearPress]);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { exitSelection(); }, [mangaId, exitSelection]);

  useEffect(() => {
    if (!selectMode) return;
    document.body.dataset.kvSelecting = "1";
    const onKey = (e) => { if (e.key === "Escape") exitSelection(); };
    window.addEventListener("keydown", onKey);
    return () => {
      delete document.body.dataset.kvSelecting;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectMode, exitSelection]);

  const toggle = useCallback((chapter) => {
    owners.current.set(chapter.id, ownerOf(chapter));
    lastToggled.current = chapter.id;
    setSelected(prev => (prev.includes(chapter.id) ? prev.filter(x => x !== chapter.id) : [...prev, chapter.id]));
  }, [ownerOf]);

  const enterWith = useCallback((chapter) => {
    owners.current.clear();
    owners.current.set(chapter.id, ownerOf(chapter));
    lastToggled.current = chapter.id;
    setSelectMode(true);
    setSelected([chapter.id]);
  }, [ownerOf]);

  const startPress = useCallback((chapter, e) => {
    if (selectMode) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    clearPress();
    press.current = { x: e.clientX, y: e.clientY, type: e.pointerType || "mouse" };
    window.addEventListener("scroll", clearPress, { capture: true, passive: true });
    timer.current = setTimeout(() => {
      timer.current = null;
      window.removeEventListener("scroll", clearPress, true);
      suppressUntil.current = Date.now() + GHOST_CLICK_MS; // evita abrir el capítulo al soltar
      navigator.vibrate?.(14);
      requireAuth(() => enterWith(chapter));
    }, LONG_PRESS_MS);
  }, [selectMode, clearPress, requireAuth, enterWith]);

  const movePress = useCallback((e) => {
    if (!timer.current) return;
    if (Math.abs(e.clientX - press.current.x) > MOVE_TOLERANCE_PX || Math.abs(e.clientY - press.current.y) > MOVE_TOLERANCE_PX) clearPress();
  }, [clearPress]);

  const rowClick = useCallback((chapter, e) => {
    if (Date.now() < suppressUntil.current) return;
    if (!selectMode) {
      if (e && (e.ctrlKey || e.metaKey)) { requireAuth(() => enterWith(chapter)); return; }
      openChapter(chapter);
      return;
    }
    // Mayús + clic selecciona un rango (escritorio)
    if (e?.shiftKey && lastToggled.current) {
      const ids = orderedRef.current;
      const a = ids.indexOf(lastToggled.current);
      const b = ids.indexOf(chapter.id);
      if (a !== -1 && b !== -1) {
        const [from, to] = a < b ? [a, b] : [b, a];
        const range = ids.slice(from, to + 1);
        range.forEach(id => owners.current.set(id, String(mangaId)));
        setSelected(prev => [...new Set([...prev, ...range])]);
        lastToggled.current = chapter.id;
        return;
      }
    }
    toggle(chapter);
  }, [selectMode, openChapter, requireAuth, enterWith, toggle, mangaId]);

  const contextMenu = useCallback((e) => {
    if (press.current.type !== "mouse" || Date.now() < suppressUntil.current) e.preventDefault();
  }, []);

  const toggleAll = useCallback((chapters) => {
    setSelected(prev => {
      const all = chapters.length > 0 && chapters.every(c => prev.includes(c.id));
      if (all) return [];
      chapters.forEach(c => owners.current.set(c.id, ownerOf(c)));
      return chapters.map(c => c.id);
    });
  }, [ownerOf]);

  const groupByManga = useCallback(() => {
    const groups = new Map();
    selected.forEach(id => {
      const owner = owners.current.get(id) ?? String(mangaId);
      if (!groups.has(owner)) groups.set(owner, []);
      groups.get(owner).push(id);
    });
    return groups;
  }, [selected, mangaId]);

  const markSelected = useCallback(async (leido) => {
    if (!selected.length || busy) return;
    setBusy(true);
    let failed = false;
    for (const [owner, ids] of groupByManga()) {
      const ok = await markChaptersBatch(owner, ids, leido);
      if (!ok) { failed = true; continue; }
      if (owner === String(mangaId)) {
        setReadChapters(prev => (leido ? [...new Set([...prev, ...ids])] : prev.filter(cid => !ids.includes(cid))));
      }
    }
    setBusy(false);
    if (failed) { notify?.("No se pudo guardar en tu cuenta. Inténtalo de nuevo.", "error"); return; }
    notify?.(`${selected.length} ${selected.length === 1 ? "capítulo marcado" : "capítulos marcados"} como ${leido ? "leídos" : "no leídos"}`);
    exitSelection();
  }, [selected, busy, groupByManga, mangaId, setReadChapters, notify, exitSelection]);

  // Las listas pertenecen a la OBRA, no al capítulo: se aplica una vez por obra distinta seleccionada.
  const applyList = useCallback(async (listKey) => {
    if (!selected.length || busy) return;
    setBusy(true);
    let failed = false;
    let count = 0;
    for (const owner of groupByManga().keys()) {
      const manga = resolveManga?.(owner);
      if (!manga) { failed = true; continue; }
      const ok = await library.setStatus(manga, listKey);
      if (ok) count += 1; else failed = true;
    }
    setBusy(false);
    if (failed && !count) { notify?.("No se pudo guardar la lista en tu cuenta.", "error"); return; }
    notify?.(listKey ? `Obra añadida a «${LIST_LABEL[listKey]}»` : "Obra quitada de tus listas");
    exitSelection();
  }, [selected, busy, groupByManga, resolveManga, library, notify, exitSelection]);

  return {
    selectMode, selected, busy,
    startPress, movePress, clearPress, rowClick, contextMenu,
    exitSelection, toggleAll, markSelected, applyList,
  };
}
