import { GENRE_MAP, ORIGINS, STATUSES, DEMOGRAPHICS, SEARCH_SORT_OPTIONS } from "../../constants/catalog.js";

const SELECT_CLASS = "text-xs px-2 py-2 rounded-lg";
const SELECT_STYLE = { background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)" };

function chipStyle(active) {
  return { background: active ? "var(--accent)" : "var(--surface2)", color: active ? "#fff" : "var(--text)" };
}

export default function SearchFilters({ filters, onChange }) {
  const toggleGenre = (genre) => {
    const genres = filters.genres.includes(genre) ? filters.genres.filter(x => x !== genre) : [...filters.genres, genre];
    onChange({ genres });
  };

  return (
    <div className="mb-4 p-3 rounded-xl space-y-3" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
      <div>
        <p className="text-xs mb-1.5 font-medium" style={{ color: "var(--muted)" }}>Categorías</p>
        <div className="flex flex-wrap gap-1.5">
          {Object.keys(GENRE_MAP).map(g => (
            <button key={g} onClick={() => toggleGenre(g)} className="text-xs px-2.5 py-1 rounded-full" style={chipStyle(filters.genres.includes(g))}>{g}</button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <select value={filters.origin} onChange={e => onChange({ origin: e.target.value })} className={SELECT_CLASS} style={SELECT_STYLE}>
          <option value="">Origen: todos</option>
          {Object.entries(ORIGINS).map(([k, v]) => <option key={v} value={v}>{k}</option>)}
        </select>
        <select value={filters.status} onChange={e => onChange({ status: e.target.value })} className={SELECT_CLASS} style={SELECT_STYLE}>
          <option value="">Estado: todos</option>
          {Object.entries(STATUSES).map(([k, v]) => <option key={v} value={v}>{k}</option>)}
        </select>
        <select value={filters.demo} onChange={e => onChange({ demo: e.target.value })} className={SELECT_CLASS} style={SELECT_STYLE}>
          <option value="">Demografía: todas</option>
          {Object.entries(DEMOGRAPHICS).map(([k, v]) => <option key={v} value={v}>{k}</option>)}
        </select>
        <select value={filters.lang} onChange={e => onChange({ lang: e.target.value })} className={SELECT_CLASS} style={SELECT_STYLE}>
          <option value="">Idioma: todos</option>
          <option value="es">Español</option><option value="en">Inglés</option>
        </select>
      </div>
      <div>
        <p className="text-xs mb-1.5 font-medium" style={{ color: "var(--muted)" }}>Ordenar por</p>
        <div className="flex flex-wrap gap-1.5">
          {SEARCH_SORT_OPTIONS.map(([value, label]) => (
            <button key={value} onClick={() => onChange({ sort: value })} className="text-xs px-2.5 py-1 rounded-full" style={chipStyle(filters.sort === value)}>{label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
