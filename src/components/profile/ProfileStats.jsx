export default function ProfileStats({ stats }) {
  return (
    <div className="grid grid-cols-4 gap-2 mb-5">
      {stats.map(([label, value]) => (
        <div key={label} className="text-center p-2 rounded-xl" style={{ background: "var(--surface)" }}>
          <p className="font-bold text-base">{value}</p>
          <p className="text-[10px]" style={{ color: "var(--muted)" }}>{label}</p>
        </div>
      ))}
    </div>
  );
}
