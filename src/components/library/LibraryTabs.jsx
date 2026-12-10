import { LIBRARY_TABS } from "../../constants/library.js";

export default function LibraryTabs({ active, onChange }) {
  return (
    <div className="flex gap-2 px-4 overflow-x-auto mb-4" style={{ scrollbarWidth: "none" }}>
      {LIBRARY_TABS.map(([key, label]) => (
        <button key={key} onClick={() => onChange(key)} className="text-xs px-3 py-1.5 rounded-full flex-shrink-0 font-medium" style={{ background: active === key ? "var(--accent)" : "var(--surface2)", color: active === key ? "#fff" : "var(--text)" }}>{label}</button>
      ))}
    </div>
  );
}
