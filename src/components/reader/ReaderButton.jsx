export default function ReaderButton({ active, onClick, icon, label }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-lg flex-shrink-0" style={{ background: active ? "var(--accent)" : "transparent", color: "#fff" }}>
      {icon}<span className="text-[9px] whitespace-nowrap">{label}</span>
    </button>
  );
}
