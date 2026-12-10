export default function Chip({ active, onClick, children }) {
  return (
    <button onClick={onClick} className="text-xs px-2.5 py-1.5 rounded-full font-medium" style={{ background: active ? "var(--accent)" : "var(--surface2)", color: active ? "#fff" : "var(--text)" }}>
      {children}
    </button>
  );
}
