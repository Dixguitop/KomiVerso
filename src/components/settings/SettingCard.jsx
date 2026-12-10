import { ChevronRight } from "lucide-react";

export default function SettingCard({ icon, label, description, value, onClick, preview }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-4 py-3.5 rounded-xl flex items-center gap-3 transition-all active:scale-[0.98] mb-2"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      {preview ? (
        <div className="w-10 h-10 rounded-lg flex-shrink-0 overflow-hidden flex items-center justify-center" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>
          {preview}
        </div>
      ) : icon ? (
        <div className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: "var(--surface2)", color: "var(--accent)" }}>
          {icon}
        </div>
      ) : null}
      <div className="min-w-0 flex-1">
        <span className="text-sm font-semibold">{label}</span>
        {description && <p className="text-[11px] truncate" style={{ color: "var(--muted)" }}>{description}</p>}
      </div>
      <div className="text-right flex-shrink-0 flex items-center gap-1.5">
        {value && <span className="text-xs font-medium" style={{ color: "var(--muted)" }}>{value}</span>}
        <ChevronRight size={16} style={{ color: "var(--muted)" }} />
      </div>
    </button>
  );
}
