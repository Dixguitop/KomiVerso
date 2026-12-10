import { ChevronLeft, X } from "lucide-react";

export default function DrawerScreen({ title, icon: Icon, onBack, onClose, children }) {
  return (
    <div className="fixed inset-0 z-[95] flex flex-col kv-page-enter" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <div className="flex items-center gap-2 px-4 py-3 flex-shrink-0" style={{ borderBottom: "1px solid var(--border)", background: "var(--bg)" }}>
        <button onClick={onBack} className="p-1 -ml-1" style={{ color: "var(--text)" }} aria-label="Volver">
          <ChevronLeft size={22} />
        </button>
        {Icon ? <Icon size={20} style={{ color: "var(--accent)", flexShrink: 0 }} /> : null}
        <h2 className="text-base font-bold flex-1">{title}</h2>
        <button onClick={onClose} style={{ color: "var(--muted)" }} aria-label="Cerrar"><X size={20} /></button>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-10">{children}</div>
    </div>
  );
}
