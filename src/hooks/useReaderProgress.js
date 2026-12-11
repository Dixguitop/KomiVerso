import { useState, useRef, useCallback, useEffect } from "react";
import { markChapterRead } from "../services/progressService.js";

const READ_THRESHOLD_PERCENT = 95;
const RECORD_INTERVAL_MS = 1200;

export function useReaderProgress({ user, record, mangaId, chapterId, mangaTitle, cover, chapterNum }) {
  const [percent, setPercent] = useState(0);
  const markedRead = useRef(false);
  const recordRef = useRef(record);
  const pending = useRef(null);
  const timer = useRef(0);
  const lastFlush = useRef(0);
  recordRef.current = record;

  const flush = useCallback(() => {
    timer.current = 0;
    const entry = pending.current;
    if (!entry) return;
    pending.current = null;
    lastFlush.current = Date.now();
    recordRef.current(entry);
  }, []);

  const save = useCallback((pct, page) => {
    setPercent(pct);
    if (!user) return;
    pending.current = { mangaId, chapterId, mangaTitle, cover, chapterNum, page, percent: Math.round(pct), timestamp: Date.now() };

    if (pct >= READ_THRESHOLD_PERCENT && !markedRead.current) {
      markedRead.current = true;
      markChapterRead(mangaId, chapterId);
    }

    const wait = RECORD_INTERVAL_MS - (Date.now() - lastFlush.current);
    if (wait <= 0) flush();
    else if (!timer.current) timer.current = setTimeout(flush, wait);
  }, [user, mangaId, chapterId, mangaTitle, cover, chapterNum, flush]);

  useEffect(() => () => {
    clearTimeout(timer.current);
    flush();
  }, [flush]);

  return { percent, save };
}
