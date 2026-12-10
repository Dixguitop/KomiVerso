import { useState, useEffect, useCallback, useRef } from "react";
import { Search, Filter } from "lucide-react";
import { GENRE_MAP } from "../constants/catalog.js";
import { searchManga } from "../services/mangaService.js";
import SearchFilters from "../components/manga/SearchFilters.jsx";
import SearchResults from "../components/manga/SearchResults.jsx";

const SEARCH_DEBOUNCE_MS = 450;

export default function SearchPage({ nav, initial }) {
  const [q, setQ] = useState(initial?.q || "");
  const [filters, setFilters] = useState({
    genres: [],
    origin: initial?.origin || "",
    status: "",
    demo: "",
    sort: initial?.sort || "relevance",
    lang: "",
  });
  const [results, setResults] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const latestRequest = useRef(0);
  const isFirstRun = useRef(true);

  const run = useCallback(() => {
    const requestId = ++latestRequest.current;
    setResults(null);
    const params = { limit: 30, [`order[${filters.sort}]`]: "desc" };
    if (q) params.title = q;
    if (filters.genres.length) params["includedTags[]"] = filters.genres.map(g => GENRE_MAP[g]);
    if (filters.origin) params["originalLanguage[]"] = [filters.origin];
    if (filters.status) params["status[]"] = [filters.status];
    if (filters.demo) params["publicationDemographic[]"] = [filters.demo];
    if (filters.lang) params["availableTranslatedLanguage[]"] = [filters.lang];
    searchManga(params)
      .then(r => { if (requestId === latestRequest.current) setResults(r.list); })
      .catch(() => { if (requestId === latestRequest.current) setResults("error"); });
  }, [q, filters]);

  useEffect(() => {
    const delay = isFirstRun.current ? 0 : SEARCH_DEBOUNCE_MS;
    const timer = setTimeout(() => {
      isFirstRun.current = false;
      run();
    }, delay);
    return () => clearTimeout(timer);
  }, [run]);

  useEffect(() => {
    if (!initial) return;
    if (initial.q !== undefined) setQ(initial.q);
    setFilters(prev => {
      const origin = initial.origin !== undefined ? initial.origin : prev.origin;
      const sort = initial.sort !== undefined ? initial.sort : prev.sort;
      return origin === prev.origin && sort === prev.sort ? prev : { ...prev, origin, sort };
    });
  }, [initial]);

  const updateFilters = useCallback((patch) => setFilters(prev => ({ ...prev, ...patch })), []);
  const openManga = useCallback((id) => nav("manga", id), [nav]);

  return (
    <div className="px-4 pt-3 pb-6">
      <div className="flex items-center gap-2 mb-3">
        <div className="flex-1 flex items-center gap-2 px-3 py-2.5 rounded-xl" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>
          <Search size={16} style={{ color: "var(--muted)" }} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Título, autor, artista…" className="flex-1 bg-transparent outline-none text-sm" />
        </div>
        <button onClick={() => setShowFilters(v => !v)} className="p-2.5 rounded-xl" style={{ background: showFilters ? "var(--accent)" : "var(--surface2)", color: showFilters ? "#fff" : "var(--text)", border: "1px solid var(--border)" }}><Filter size={16} /></button>
      </div>

      {showFilters && <SearchFilters filters={filters} onChange={updateFilters} />}

      <SearchResults results={results} onRetry={run} onOpen={openManga} />
    </div>
  );
}
