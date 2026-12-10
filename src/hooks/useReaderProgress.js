import { useState, useRef, useCallback } from "react";
import { markChapterRead } from "../services/progressService.js";

const READ_THRESHOLD_PERCENT = 95;

export function useReaderProgress({ user, record, mangaId, chapterId, mangaTitle, cover, chapterNum }) {
  const [percent, setPercent] = useState(0);
  const markedRead = useRef(false);

  const save = useCallback((pct, page) => {
    setPercent(pct);
    if (!user) return;
    record({ mangaId, chapterId, mangaTitle, cover, chapterNum, page, percent: Math.round(pct), timestamp: Date.now() });

    if (pct >= READ_THRESHOLD_PERCENT && !markedRead.current) {
      markedRead.current = true;
      markChapterRead(mangaId, chapterId);
    }
  }, [user, record, mangaId, chapterId, mangaTitle, cover, chapterNum]);

  return { percent, save };
}
