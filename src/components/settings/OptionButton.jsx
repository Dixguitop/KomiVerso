import { CheckCircle } from "lucide-react";

export default function OptionButton({ selected, onClick, children, animationDelay }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left px-4 py-3.5 rounded-xl flex items-center justify-between"
      style={{
        background: selected ? "var(--surface2)" : "var(--surface)",
        border: selected ? "2px solid var(--accent)" : "1px solid var(--border)",
        animation: animationDelay === undefined ? undefined : `kv-fade-in 0.28s ease ${animationDelay}ms both`,
      }}
    >
      <span className="text-sm font-medium flex items-center gap-2">{children}</span>
      {selected && <CheckCircle size={16} style={{ color: "var(--accent)" }} />}
    </button>
  );
}
