import { useState, useEffect, useCallback, useMemo } from "react";
import { EMPTY_LIBRARY, STATUS_LISTS } from "../constants/library.js";
import {
  fetchRemoteLibrary, fetchLocalLibrary, saveLocalLibrary,
  setRemoteStatus, toggleRemoteFavorite,
} from "../services/libraryService.js";

export function useLibrary(email) {
  const [lib, setLib] = useState(EMPTY_LIBRARY);

  const refresh = useCallback(async () => {
    if (!email) { setLib(EMPTY_LIBRARY); return; }
    try {
      setLib(await fetchRemoteLibrary(email));
    } catch {
      const local = await fetchLocalLibrary(email);
      if (local) setLib(local);
    }
  }, [email]);

  useEffect(() => { refresh(); }, [refresh]);

  const setStatus = useCallback(async (manga, listKey) => {
    const next = { ...lib };
    STATUS_LISTS.forEach(k => { next[k] = lib[k].filter(m => m.id !== manga.id); });
    if (listKey && STATUS_LISTS.includes(listKey)) next[listKey] = [{ ...manga, updatedAt: Date.now() }, ...next[listKey]];
    setLib(next);
    if (!email) return;
    try {
      await setRemoteStatus(email, manga, listKey);
      await refresh();
    } catch (e) {
      console.warn("set-status API failed, local only", e);
      await saveLocalLibrary(email, next);
    }
  }, [lib, email, refresh]);

  const toggleFavorite = useCallback(async (manga) => {
    const has = lib.favoritos.some(m => m.id === manga.id);
    const next = {
      ...lib,
      favoritos: has
        ? lib.favoritos.filter(m => m.id !== manga.id)
        : [{ ...manga, updatedAt: Date.now() }, ...lib.favoritos],
    };
    setLib(next);
    if (!email) return;
    try {
      await toggleRemoteFavorite(email, manga);
      await refresh();
    } catch (e) {
      console.warn("toggle-favorite API failed, local only", e);
      await saveLocalLibrary(email, next);
    }
  }, [lib, email, refresh]);

  const statusOf = useCallback((id) => STATUS_LISTS.find(k => lib[k].some(m => m.id === id)) ?? null, [lib]);
  const isFav = useCallback((id) => lib.favoritos.some(m => m.id === id), [lib]);

  return useMemo(
    () => ({ lib, setStatus, toggleFavorite, statusOf, isFav }),
    [lib, setStatus, toggleFavorite, statusOf, isFav]
  );
}
