import { Award } from "lucide-react";
import { rankForLevel, xpProgress } from "../../utils/gamification.js";
import AvatarPicker from "./AvatarPicker.jsx";

export default function ProfileHeader({ user }) {
  const progress = xpProgress(user.xp ?? 0);
  const level = user.level ?? progress.level;
  const rank = rankForLevel(level);

  return (
    <div className="flex flex-col items-center text-center mb-5">
      <AvatarPicker user={user} />
      <h1 className="font-bold text-lg">{user.username}</h1>
      <p className="text-xs" style={{ color: "var(--muted)" }}>{user.email}</p>
      {user.activeTitle && <p className="text-xs mt-0.5 font-medium" style={{ color: "var(--accent)" }}>{user.activeTitle}</p>}
      <span className="text-xs mt-1 px-2 py-0.5 rounded-full flex items-center gap-1" style={{ background: "var(--surface2)" }}>
        <Award size={12} /> {rank.icon} {rank.label} · Nv. {level}
      </span>
      <div className="w-full max-w-xs mt-2">
        <div className="flex justify-between text-[10px] mb-0.5" style={{ color: "var(--muted)" }}>
          <span>{progress.into} / {progress.need} XP</span>
          <span>Nv. {level}{level < 50 ? ` → ${level + 1}` : " MAX"}</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--surface2)" }}>
          <div className="h-full rounded-full transition-all" style={{ width: `${progress.pct}%`, background: "var(--accent)" }} />
        </div>
      </div>
    </div>
  );
}
