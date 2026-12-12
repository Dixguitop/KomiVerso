import { useState } from "react";
import { X, CheckCircle2, Circle, ListChecks, Bookmark, Check, Loader2, Trash2, AlertCircle } from "lucide-react";
import { LIST_OPTIONS } from "../../constants/libraryMeta.js";

/**
 * Barra contextual del modo selección. La X vive a la izquierda de la primera fila, a 44 px mínimo,
 * dentro del flujo de la barra (que flota sobre la navegación inferior): nunca queda pegada arriba
 * ni tapada por la barra del navegador, la navegación o las safe areas.
 */
export default function ChapterSelectionBar({ count, total, allSelected, busy, currentStatus, mangaTitle, notice, onToggleAll, onMarkRead, onMarkUnread, onApplyList, onExit }) {
  const [listsOpen, setListsOpen] = useState(false);
  const none = count === 0;

  return (
    <div className="kv-selbar" role="toolbar" aria-label="Acciones de capítulos seleccionados">
      <div className="kv-selbar-card">
        {notice && (
          <div className="px-3 py-2 text-xs font-semibold flex items-center gap-1.5" style={{ background: notice.kind === "error" ? "var(--surface2)" : "var(--accent-bg)", color: notice.kind === "error" ? "var(--text)" : "var(--accent)" }}>
            {notice.kind === "error" ? <AlertCircle size={14} /> : <Check size={14} />} {notice.text}
          </div>
        )}

        {listsOpen && (
          <div className="p-3" style={{ borderBottom: "1px solid var(--border)" }}>
            <p className="text-xs mb-2 flex items-center gap-1.5" style={{ color: "var(--muted)" }}>
              <Bookmark size={13} /> <span className="truncate">Añadir {mangaTitle ? `«${mangaTitle}»` : "la obra"} a…</span>
            </p>
            <div className="grid grid-cols-2 gap-2">
              {LIST_OPTIONS.map(({ key, label, Icon }) => {
                const active = currentStatus === key;
                return (
                  <button key={key} disabled={busy || none} onClick={() => onApplyList(key)} className={`kv-selbtn justify-start px-3 ${active ? "kv-selbtn-soft" : ""}`} aria-pressed={active}>
                    <Icon size={16} /> <span className="flex-1 text-left">{label}</span>{active && <Check size={14} />}
                  </button>
                );
              })}
            </div>
            {currentStatus && (
              <button disabled={busy || none} onClick={() => onApplyList(null)} className="kv-selbtn w-full mt-2 px-3" style={{ color: "var(--muted)" }}>
                <Trash2 size={15} /> Quitar de mis listas
              </button>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 p-2.5">
          <button onClick={onExit} className="kv-selbtn kv-selbtn-accent flex-shrink-0" aria-label="Salir de la selección" title="Salir de la selección">
            <X size={20} strokeWidth={2.6} />
          </button>
          <div className="flex-1 min-w-0 px-1">
            <p className="text-sm font-bold leading-tight">{count} {count === 1 ? "seleccionado" : "seleccionados"}</p>
            <p className="text-[11px] leading-tight" style={{ color: "var(--muted)" }}>de {total} capítulos</p>
          </div>
          <button onClick={onToggleAll} className="kv-selbtn px-3 flex-shrink-0" aria-pressed={allSelected}>
            <ListChecks size={17} /> <span className="kv-selbtn-label">{allSelected ? "Ninguno" : "Todos"}</span>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 px-2.5 pb-2.5">
          <button disabled={busy || none} onClick={onMarkRead} className="kv-selbtn kv-selbtn-soft px-2">
            {busy ? <Loader2 size={16} className="animate-spin" /> : <CheckCircle2 size={17} />} <span className="kv-selbtn-label">Leído</span>
          </button>
          <button disabled={busy || none} onClick={onMarkUnread} className="kv-selbtn px-2">
            <Circle size={17} /> <span className="kv-selbtn-label">No leído</span>
          </button>
          <button disabled={busy || none} onClick={() => setListsOpen(v => !v)} className={`kv-selbtn px-2 ${listsOpen ? "kv-selbtn-soft" : ""}`} aria-expanded={listsOpen}>
            <Bookmark size={17} /> <span className="kv-selbtn-label">Listas</span>
          </button>
        </div>
      </div>
    </div>
  );
}
