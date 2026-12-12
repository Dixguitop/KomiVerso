import LyriaArt from "../lyria/LyriaArt.jsx";

export function Card({ accent = false, className = "", children, ...props }) {
  return <div className={`kv-card ${accent ? "kv-card-accent" : ""} ${className}`} {...props}>{children}</div>;
}

export function SectionTitle({ icon: Icon, children, right }) {
  return (
    <div className="flex items-center justify-between gap-2 mb-2.5">
      <h2 className="text-sm font-bold flex items-center gap-2">{Icon && <Icon size={16} style={{ color: "var(--accent)" }} />}{children}</h2>
      {right}
    </div>
  );
}

export function IconBadge({ icon: Icon, size = 40, iconSize = 20, locked = false }) {
  return (
    <span className={`kv-badge ${locked ? "kv-badge-locked" : ""}`} style={{ width: size, height: size }}>
      <Icon size={iconSize} />
    </span>
  );
}

export function ProgressBar({ value, max, label }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="kv-bar" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={label}>
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}

export function StatCard({ icon, label, value, hint }) {
  return (
    <Card className="flex items-center gap-3 !p-3">
      <IconBadge icon={icon} size={38} iconSize={18} />
      <div className="min-w-0">
        <p className="font-bold text-lg leading-tight">{value}</p>
        <p className="text-[11px] leading-tight" style={{ color: "var(--muted)" }}>{label}</p>
        {hint && <p className="text-[10px] leading-tight mt-0.5" style={{ color: "var(--muted)" }}>{hint}</p>}
      </div>
    </Card>
  );
}

export function EmptyState({ icon: Icon, scene, children }) {
  return (
    <Card className="flex flex-col items-center text-center gap-2 py-6">
      {scene ? <LyriaArt scene={scene} size="sm" /> : <IconBadge icon={Icon} locked />}
      <p className="text-sm" style={{ color: "var(--muted)" }}>{children}</p>
    </Card>
  );
}
