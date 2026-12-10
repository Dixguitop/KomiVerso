import { useState, useRef, useEffect, useCallback } from "react";
import { markChaptersBatch } from "../services/progressService.js";

const LONG_PRESS_MS = 500;
const MOVE_TOLERANCE_PX = 10;

export function useChapterSelection({ mangaId, requireAuth, openChapter, setReadChapters }) {
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState([]);
  const pressTimer = useRef(null);
  const pressFired = useRef(false);
  const pressStartPos = useRef(null);

  useEffect(() => () => clearTimeout(pressTimer.current), []);

  const clearPress = useCallback(() => clearTimeout(pressTimer.current), []);

  const startPress = useCallback((chapterId, e) => {
    pressFired.current = false;
    pressStartPos.current = e && e.touches ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    pressTimer.current = setTimeout(() => {
      pressFired.current = true;
      requireAuth(() => { setSelectMode(true); setSelected([chapterId]); });
    }, LONG_PRESS_MS);
  }, [requireAuth]);

  const movePress = useCallback((e) => {
    const start = pressStartPos.current;
    if (!start || !e.touches || !e.touches[0]) return;
    const dx = Math.abs(e.touches[0].clientX - start.x);
    const dy = Math.abs(e.touches[0].clientY - start.y);
    if (dx > MOVE_TOLERANCE_PX || dy > MOVE_TOLERANCE_PX) clearTimeout(pressTimer.current);
  }, []);

  const rowClick = useCallback((chapter) => {
    if (pressFired.current) { pressFired.current = false; return; }
    if (selectMode) {
      setSelected(prev => (prev.includes(chapter.id) ? prev.filter(x => x !== chapter.id) : [...prev, chapter.id]));
      return;
    }
    openChapter(chapter);
  }, [selectMode, openChapter]);

  const exitSelection = useCallback(() => { setSelectMode(false); setSelected([]); }, []);

  const selectAll = useCallback((chapters) => setSelected(chapters.map(c => c.id)), []);

  const markSelected = useCallback(async (leido) => {
    if (!selected.length) return;
    const ok = await markChaptersBatch(mangaId, selected, leido);
    if (ok) {
      setReadChapters(prev => (leido
        ? [...new Set([...prev, ...selected])]
        : prev.filter(cid => !selected.includes(cid))));
    }
    exitSelection();
  }, [selected, mangaId, setReadChapters, exitSelection]);

  return { selectMode, selected, startPress, clearPress, movePress, rowClick, exitSelection, selectAll, markSelected };
}
