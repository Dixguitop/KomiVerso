import { useState, useEffect } from "react";
import { GENRE_MAP } from "../constants/catalog.js";
import { getMangaById, getChapters, getCachedChapters, searchManga } from "../services/mangaService.js";
import { getReadChapters } from "../services/progressService.js";

const RELATED_GENRES = 2;
const RELATED_LIMIT = 10;

export function useMangaDetails(id, loggedIn) {
  const [manga, setManga] = useState(null);
  const [chapters, setChapters] = useState(null);
  const [readChapters, setReadChapters] = useState([]);
  const [related, setRelated] = useState(null);

  useEffect(() => {
    let active = true;
    setManga(null);
    setRelated(null);

    getMangaById(id).then(m => { if (active) setManga(m); }).catch(() => { if (active) setManga(false); });

    if (loggedIn) getReadChapters(id).then(read => { if (active) setReadChapters(read); });
    else setReadChapters([]);

    const cached = getCachedChapters(id);
    if (cached) {
      setChapters(cached);
    } else {
      setChapters(null);
      getChapters(id).then(c => { if (active) setChapters(c); }).catch(() => { if (active) setChapters([]); });
    }

    return () => { active = false; };
  }, [id, loggedIn]);

  useEffect(() => {
    if (!manga) return;
    let active = true;
    const genreIds = (manga.tags || []).map(tag => GENRE_MAP[tag]).filter(Boolean).slice(0, RELATED_GENRES);
    if (genreIds.length === 0) {
      setRelated([]);
      return;
    }
    searchManga({ "includedTags[]": genreIds, limit: RELATED_LIMIT })
      .then(r => { if (active) setRelated(r.list.filter(x => x.id !== id)); })
      .catch(() => { if (active) setRelated([]); });
    return () => { active = false; };
  }, [manga, id]);

  return { manga, chapters, readChapters, setReadChapters, related };
}
