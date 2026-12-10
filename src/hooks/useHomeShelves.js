import { useState, useEffect, useCallback } from "react";
import { searchManga } from "../services/mangaService.js";

const SHELF_QUERIES = {
  trending: { "order[followedCount]": "desc", limit: 15 },
  latest: { "order[latestUploadedChapter]": "desc", limit: 15 },
  topRated: { "order[rating]": "desc", limit: 15 },
  newTitles: { "order[createdAt]": "desc", limit: 15 },
  manhwa: { "order[followedCount]": "desc", limit: 15, "originalLanguage[]": ["ko"] },
};

export function useHomeShelves() {
  const [shelves, setShelves] = useState({});
  const [failed, setFailed] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback((keepData = false) => {
    if (!keepData) setShelves({});
    setFailed(false);
    setRefreshing(true);
    const tasks = Object.entries(SHELF_QUERIES).map(([id, params]) =>
      searchManga(params).then(r => setShelves(prev => ({ ...prev, [id]: r.list })))
    );
    Promise.allSettled(tasks).then(results => {
      if (results.some(r => r.status === "rejected")) setFailed(true);
      setRefreshing(false);
    });
  }, []);

  useEffect(() => { load(); }, [load]);

  return { shelves, failed, refreshing, load };
}
