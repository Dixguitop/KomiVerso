export default function PreferenceRow({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl mb-2" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
      <span className="text-sm font-medium">{label}</span>
      <div className="flex items-center gap-1.5 flex-shrink-0">{children}</div>
    </div>
  );
}
