import { ArrowUpDown } from "lucide-react";
import { useT } from "../../hooks/useT.js";

function filterStyle(active) {
  return { background: active ? "var(--accent)" : "var(--surface2)", color: active ? "#fff" : "var(--text)" };
}

export default function ChapterFilters({ counts, lang, onLangChange, order, onToggleOrder }) {
  const t = useT();
  const options = [
    { id: "all", label: t("allLangs"), count: counts.all },
    { id: "es", label: t("langEs"), count: counts.es },
    { id: "es-la", label: t("langEsLa"), count: counts["es-la"] },
    { id: "en", label: t("langEn"), count: counts.en },
  ].filter(x => x.id === "all" || x.count > 0);

  return (
    <div className="flex gap-1.5 overflow-x-auto mb-3 pb-1" style={{ scrollbarWidth: "none" }}>
      {options.map(x => (
        <button key={x.id} onClick={() => onLangChange(x.id)} className="text-xs px-2.5 py-1.5 rounded-full flex-shrink-0 font-medium" style={filterStyle(lang === x.id)}>
          {x.label} ({x.count})
        </button>
      ))}
      {counts.other > 0 && (
        <button onClick={() => onLangChange("other")} className="text-xs px-2.5 py-1.5 rounded-full flex-shrink-0 font-medium" style={filterStyle(lang === "other")}>
          Other ({counts.other})
        </button>
      )}
      <button onClick={onToggleOrder} className="text-xs px-2.5 py-1.5 rounded-full flex-shrink-0 font-medium flex items-center gap-1" style={{ background: "var(--surface2)", color: "var(--text)" }}>
        <ArrowUpDown size={12} /> {order === "desc" ? "Mayor a menor" : "Menor a mayor"}
      </button>
    </div>
  );
}
