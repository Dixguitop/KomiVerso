import { Check, X } from "lucide-react";
import Btn from "../common/Btn.jsx";

export default function ChapterSelectionBar({ count, onSelectAll, onMarkRead, onMarkUnread, onExit }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center gap-2 px-3 py-3 overflow-x-auto" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}>
      <span className="text-xs flex-shrink-0" style={{ color: "var(--muted)" }}>{count} sel.</span>
      <Btn size="sm" variant="outline" onClick={onSelectAll} className="flex-shrink-0">Todos</Btn>
      <Btn size="sm" variant="solid" onClick={onMarkRead} className="flex-shrink-0"><Check size={13} /> Marcar leídos</Btn>
      <Btn size="sm" variant="outline" onClick={onMarkUnread} className="flex-shrink-0">No leídos</Btn>
      <Btn size="sm" variant="outline" onClick={onExit} className="flex-shrink-0 ml-auto"><X size={13} /></Btn>
    </div>
  );
}
