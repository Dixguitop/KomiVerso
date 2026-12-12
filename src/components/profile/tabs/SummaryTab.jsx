import { Award, BookOpenCheck, CheckCheck, Heart, Zap, Flame, CalendarCheck, Clock, Trophy, ChevronRight } from "lucide-react";
import Avatar from "../../common/Avatar.jsx";
import { rankForLevel, xpProgress } from "../../../utils/gamification.js";
import { Card, SectionTitle, IconBadge, ProgressBar, StatCard } from "../ui.jsx";
import { rankIcon, logroIcon } from "../iconMap.js";

function sinceLabel(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("es-ES", { month: "short", year: "numeric" });
}

export default function SummaryTab({ user, data, fallback, prefs, onGoTo }) {
  const progress = xpProgress(user.xp ?? 0);
  const level = Math.max(user.level ?? 1, progress.level);
  const rank = rankForLevel(level);
  const RankIcon = rankIcon(rank.id);
  const stats = data?.stats;

  const nextGoals = (data?.logros || [])
    .filter(l => !l.desbloqueado)
    .sort((a, b) => b.progreso / b.objetivo - a.progreso / a.objetivo)
    .slice(0, 3);

  return (
    <div className="space-y-4">
      <Card accent className="flex flex-col items-center text-center">
        <Avatar user={user} lyriaFallback className="w-24 h-24 rounded-full text-3xl font-bold" fallbackText={(user.username || "?")[0].toUpperCase()} />
        <h1 className="font-bold text-xl mt-3 break-words max-w-full">{user.username}</h1>
        {prefs.showEmail && <p className="text-xs" style={{ color: "var(--muted)" }}>{user.email}</p>}
        {user.activeTitle ? (
          <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "var(--accent-bg)", color: "var(--accent)", border: "1px solid var(--accent-border)" }}>
            <Award size={13} /> {user.activeTitle}
          </span>
        ) : (
          <button onClick={() => onGoTo("titulos")} className="mt-2 text-xs underline" style={{ color: "var(--muted)" }}>Equipa un título</button>
        )}
        {user.bio && <p className="text-sm mt-3 max-w-sm break-words" style={{ color: "var(--muted)" }}>{user.bio}</p>}

        <div className="w-full max-w-sm mt-4 text-left">
          <div className="flex items-center gap-2.5 mb-2">
            <IconBadge icon={RankIcon} size={36} iconSize={18} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold leading-tight">{rank.label}</p>
              <p className="text-[11px] leading-tight" style={{ color: "var(--muted)" }}>Nivel {level}</p>
            </div>
            <p className="text-xs font-semibold" style={{ color: "var(--accent)" }}>{user.xp ?? 0} XP</p>
          </div>
          <ProgressBar value={progress.into} max={progress.need} label="Progreso al siguiente nivel" />
          <div className="flex justify-between text-[11px] mt-1" style={{ color: "var(--muted)" }}>
            <span>{progress.into} / {progress.need} XP</span>
            <span>{level < 50 ? `Nivel ${level + 1}` : "Nivel máximo"}</span>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-2.5">
        <StatCard icon={BookOpenCheck} label="Capítulos leídos" value={stats?.capitulos ?? fallback.chapters} />
        <StatCard icon={CheckCheck} label="Obras completadas" value={stats?.completadas ?? fallback.completed} />
        <StatCard icon={Heart} label="Favoritos" value={stats?.favoritos ?? fallback.favorites} />
        <StatCard icon={Zap} label="Experiencia" value={`${user.xp ?? 0} XP`} />
      </div>

      {stats && (
        <Card>
          <SectionTitle icon={Flame}>Actividad general</SectionTitle>
          <div className="grid grid-cols-2 gap-x-3 gap-y-3 text-sm">
            <Info icon={Flame} label="Racha actual" value={`${stats.rachaActual} ${stats.rachaActual === 1 ? "día" : "días"}`} />
            <Info icon={Trophy} label="Mejor racha" value={`${stats.rachaMejor} ${stats.rachaMejor === 1 ? "día" : "días"}`} />
            <Info icon={CalendarCheck} label="Días activos" value={stats.diasActivos} />
            <Info icon={BookOpenCheck} label="Últimos 7 días" value={`${stats.ultimos7} cap.`} />
            <Info icon={Clock} label="Leyendo desde" value={sinceLabel(stats.primeraLectura)} />
            <Info icon={Heart} label="Obras distintas" value={stats.obras} />
          </div>
        </Card>
      )}

      {nextGoals.length > 0 && (
        <Card>
          <SectionTitle icon={Trophy} right={<button onClick={() => onGoTo("logros")} className="text-xs flex items-center gap-0.5" style={{ color: "var(--accent)" }}>Ver todos <ChevronRight size={14} /></button>}>Próximos logros</SectionTitle>
          <div className="space-y-3">
            {nextGoals.map(l => {
              const Icon = logroIcon(l.icono);
              return (
                <div key={l.id} className="flex items-center gap-3">
                  <IconBadge icon={Icon} size={36} iconSize={18} locked />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2 text-xs mb-1"><span className="font-semibold truncate">{l.nombre}</span><span style={{ color: "var(--muted)" }}>{l.progreso}/{l.objetivo}</span></div>
                    <ProgressBar value={l.progreso} max={l.objetivo} label={l.nombre} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      )}
    </div>
  );
}

function Info({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2 min-w-0">
      <Icon size={15} style={{ color: "var(--accent)", flex: "0 0 auto" }} />
      <div className="min-w-0"><p className="font-semibold leading-tight truncate">{value}</p><p className="text-[11px] leading-tight" style={{ color: "var(--muted)" }}>{label}</p></div>
    </div>
  );
}
