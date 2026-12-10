import { ChevronRight } from "lucide-react";

export default function MenuList({ items }) {
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <button
          key={item.label}
          onClick={item.action}
          className="w-full text-left px-4 py-3.5 rounded-xl flex items-center justify-between transition-all active:scale-[0.98]"
          style={{ background: "var(--surface)", border: "1px solid var(--border)", animation: `kv-fade-in 0.28s ease ${i * 40}ms both` }}
        >
          <span className="text-sm font-medium">{item.label}</span>
          <ChevronRight size={16} style={{ color: "var(--muted)" }} />
        </button>
      ))}
    </div>
  );
}
