import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { XP_PER_CHAPTER } from "../constants/gamification.js";
import { levelFromXp, titlesUnlocked } from "../utils/gamification.js";
import { readStorage, writeStorage } from "../services/storageService.js";

const HISTORY_LIMIT = 500;

async function awardChapterXp(auth, chaptersRead) {
  const newXp = (auth.user.xp ?? 0) + XP_PER_CHAPTER;
  const unlocked = titlesUnlocked(newXp, chaptersRead);
  const prevTitles = Array.isArray(auth.user.titles) ? auth.user.titles : [];
  const mergedTitles = [...new Set([...prevTitles, ...unlocked])];
  await auth.updateProfile({
    xp: newXp,
    level: levelFromXp(newXp),
    titles: mergedTitles,
    activeTitle: auth.user.activeTitle || mergedTitles[mergedTitles.length - 1] || null,
  });
}

export function useHistory(email, auth) {
  const [history, setHistory] = useState([]);
  const historyRef = useRef(history);

  useEffect(() => {
    if (!email) {
      historyRef.current = [];
      setHistory([]);
      return;
    }
    (async () => {
      const stored = await readStorage(`history:${email}`, true);
      if (stored) {
        historyRef.current = stored;
        setHistory(stored);
      }
    })();
  }, [email]);

  const record = useCallback(async (entry) => {
    if (!email) return;
    const current = historyRef.current;
    const sameChapter = (h) => h.mangaId === entry.mangaId && h.chapterId === entry.chapterId;
    const isNewChapter = !current.some(sameChapter);
    const next = [entry, ...current.filter(h => !sameChapter(h))].slice(0, HISTORY_LIMIT);
    historyRef.current = next;
    setHistory(next);
    await writeStorage(`history:${email}`, next, true);

    if (isNewChapter && auth?.user) {
      try {
        await awardChapterXp(auth, next.length);
      } catch (e) {
        console.warn("No se pudo guardar XP en la cuenta:", e);
      }
    }
  }, [email, auth]);

  return useMemo(() => ({ history, record }), [history, record]);
}
