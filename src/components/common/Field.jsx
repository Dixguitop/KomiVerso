export default function Field({ label, ...props }) {
  return (
    <label className="block mb-3">
      <span className="block text-xs mb-1.5" style={{ color: "var(--muted)" }}>{label}</span>
      <input {...props} className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={{ background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)" }} />
    </label>
  );
}
