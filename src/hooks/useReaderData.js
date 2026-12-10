import { useState, useEffect, useCallback } from "react";
import { getChapterPages, getChapters } from "../services/mangaService.js";
import { readStorage, writeStorage } from "../services/storageService.js";

function describeError(err) {
  return err?.detail || err?.message || "";
}

export function useReaderData(mangaId, chapterId) {
  const [pages, setPages] = useState(null);
  const [pageError, setPageError] = useState("");
  const [chapters, setChapters] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);
  const bookmarkKey = `bookmarks:${mangaId}:${chapterId}`;

  useEffect(() => {
    let active = true;
    setPages(null);
    setPageError("");
    getChapterPages(chapterId)
      .then(p => { if (active) setPages(p); })
      .catch(err => { if (active) { setPages(false); setPageError(describeError(err)); } });
    getChapters(mangaId)
      .then(c => { if (active) setChapters(c); })
      .catch(() => { if (active) setChapters([]); });
    readStorage(bookmarkKey).then(b => { if (active) setBookmarks(b || []); });
    return () => { active = false; };
  }, [chapterId, mangaId, bookmarkKey]);

  const retry = useCallback(() => {
    setPages(null);
    setPageError("");
    getChapterPages(chapterId)
      .then(setPages)
      .catch(err => { setPages(false); setPageError(describeError(err)); });
  }, [chapterId]);

  const toggleBookmark = useCallback(async (page) => {
    const next = bookmarks.includes(page) ? bookmarks.filter(b => b !== page) : [...bookmarks, page];
    setBookmarks(next);
    await writeStorage(bookmarkKey, next);
  }, [bookmarks, bookmarkKey]);

  return { pages, pageError, chapters, bookmarks, retry, toggleBookmark };
}
