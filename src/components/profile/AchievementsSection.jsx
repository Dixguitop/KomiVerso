import { Award } from "lucide-react";

export default function AchievementsSection({ achievements }) {
  return (
    <div className="mb-5">
      <p className="text-xs font-semibold mb-2 flex items-center gap-1.5"><Award size={14} /> Logros</p>
      <div className="flex gap-2 flex-wrap">
        {achievements.map(a => (
          <span key={a.label} className="text-xs px-2.5 py-1.5 rounded-full" style={{ background: a.done ? "var(--accent)" : "var(--surface2)", color: a.done ? "#fff" : "var(--muted)", opacity: a.done ? 1 : 0.6 }}>{a.icon} {a.label}</span>
        ))}
      </div>
    </div>
  );
}
