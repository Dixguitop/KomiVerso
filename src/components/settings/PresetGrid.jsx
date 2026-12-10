import { PRESETS } from "../../constants/themes.js";

export default function PresetGrid({ selectedId, onSelect }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {PRESETS.map(p => (
        <button key={p.id} onClick={() => onSelect(p.id)} className="p-2 rounded-xl text-left" style={{ border: selectedId === p.id ? "2px solid var(--accent)" : "1px solid var(--border)", background: p.bg }}>
          <div className="flex gap-1 mb-1.5">
            <span className="w-3 h-3 rounded-full" style={{ background: p.accent }} />
            <span className="w-3 h-3 rounded-full" style={{ background: p.surface2 }} />
            <span className="w-3 h-3 rounded-full" style={{ background: p.mode === "dark" ? "#fff" : "#000" }} />
          </div>
          <span className="text-[10px] font-medium" style={{ color: p.text }}>{p.label}</span>
        </button>
      ))}
    </div>
  );
}
