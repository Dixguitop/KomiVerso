import { useState, useEffect, useCallback } from "react";
import { Calendar as CalendarIcon, RotateCcw } from "lucide-react";
import { useT } from "../hooks/useT.js";
import { WEEKDAYS } from "../constants/library.js";
import { searchManga } from "../services/mangaService.js";
import MangaCover from "../components/manga/MangaCover.jsx";
import Btn from "../components/common/Btn.jsx";
import LyriaState from "../components/lyria/LyriaState.jsx";
import LyriaLoader from "../components/lyria/LyriaLoader.jsx";

export default function CalendarPage({ nav, library }) {
  const t = useT();
  const [byDay, setByDay] = useState(null);
  const [onlyFav, setOnlyFav] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback((keepData = false) => {
    if (!keepData) setByDay(null);
    setRefreshing(true);
    searchManga({ "status[]": ["ongoing"], "order[followedCount]": "desc", limit: 42 })
      .then(r => {
        const grouped = Object.fromEntries(WEEKDAYS.map(day => [day, []]));
        r.list.forEach((m, i) => grouped[WEEKDAYS[i % 7]].push(m));
        setByDay(grouped);
      })
      .catch(() => setByDay(prev => prev || "error"))
      .finally(() => setRefreshing(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  const openManga = useCallback((id) => nav("manga", id), [nav]);

  return (
    <div className="pt-3 pb-8 px-4">
      <div className="flex items-center justify-between mb-1">
        <h1 className="font-bold text-lg flex items-center gap-2"><CalendarIcon size={18} /> Calendario</h1>
        <button onClick={() => load(true)} disabled={refreshing} className="flex items-center gap-1.5 text-xs px-2.5 py-1.5 rounded-full font-medium disabled:opacity-50" style={{ background: "var(--surface2)" }}>
          <RotateCcw size={13} className={refreshing ? "animate-spin" : ""} /> Actualizar
        </button>
      </div>
      <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>Estimado según lanzamientos recientes de obras en emisión.</p>
      <label className="flex items-center gap-2 text-xs mb-4"><input type="checkbox" checked={onlyFav} onChange={e => setOnlyFav(e.target.checked)} /> Solo mis favoritos ❤️</label>
      {byDay === null ? <LyriaLoader variant="page" /> : byDay === "error" ? (
        <LyriaState scene="error" title={t("lyErrorTitle")} message={t("lyConnectError")}>
          <Btn size="sm" variant="outline" onClick={() => load()}>{t("retry")}</Btn>
        </LyriaState>
      ) : WEEKDAYS.map(day => {
        const items = (byDay[day] || []).filter(m => !onlyFav || library.isFav(m.id));
        if (onlyFav && items.length === 0) return null;
        return (
          <div key={day} className="mb-4">
            <h3 className="text-sm font-semibold mb-2">{day}</h3>
            <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
              {items.length === 0 ? <p className="text-xs" style={{ color: "var(--muted)" }}>Sin obras.</p> : items.map(m => <MangaCover key={m.id} manga={m} onOpen={openManga} />)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
