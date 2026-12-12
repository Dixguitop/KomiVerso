import { useMemo, useState } from "react";
import { Trophy, Lock, Check, Zap } from "lucide-react";
import { Card, IconBadge, ProgressBar, EmptyState } from "../ui.jsx";
import { logroIcon, categoryIcon } from "../iconMap.js";

export default function AchievementsTab({ data }) {
  const [cat, setCat] = useState("todos");
  const logros = data?.logros || [];
  const categorias = data?.categorias || [];

  const list = useMemo(
    () => logros
      .filter(l => cat === "todos" || l.categoria === cat)
      .sort((a, b) => Number(b.desbloqueado) - Number(a.desbloqueado) || b.progreso / b.objetivo - a.progreso / a.objetivo),
    [logros, cat]
  );

  if (!logros.length) return <EmptyState icon={Trophy} scene="error">No se pudieron cargar tus logros.</EmptyState>;

  const done = logros.filter(l => l.desbloqueado).length;
  const xp = logros.filter(l => l.desbloqueado).reduce((a, l) => a + l.xp, 0);

  return (
    <div className="space-y-3">
      <Card accent>
        <div className="flex items-center gap-3">
          <IconBadge icon={Trophy} size={44} iconSize={22} />
          <div className="flex-1">
            <p className="font-bold">{done} de {logros.length} logros</p>
            <p className="text-[11px]" style={{ color: "var(--muted)" }}>{xp} XP obtenidos en recompensas</p>
          </div>
        </div>
        <div className="mt-3"><ProgressBar value={done} max={logros.length} label="Logros desbloqueados" /></div>
      </Card>

      <div className="kv-hscroll" role="tablist" aria-label="Categorías de logros">
        <button className="kv-chip flex-shrink-0" aria-pressed={cat === "todos"} onClick={() => setCat("todos")}>Todos</button>
        {categorias.map(c => {
          const Icon = categoryIcon(c.id);
          return <button key={c.id} className="kv-chip flex-shrink-0 flex items-center gap-1.5" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}><Icon size={13} /> {c.nombre}</button>;
        })}
      </div>

      <div className="space-y-2.5">
        {list.map(l => {
          const Icon = logroIcon(l.icono);
          return (
            <Card key={l.id} className="!p-3" style={l.desbloqueado ? { borderColor: "var(--accent-border)" } : undefined}>
              <div className="flex items-center gap-3">
                <IconBadge icon={l.desbloqueado ? Icon : Lock} size={44} iconSize={20} locked={!l.desbloqueado} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-bold leading-tight truncate" style={{ color: l.desbloqueado ? "var(--text)" : "var(--muted)" }}>{l.nombre}</p>
                    {l.desbloqueado && <Check size={14} style={{ color: "var(--accent)", flex: "0 0 auto" }} />}
                  </div>
                  <p className="text-[11px] leading-snug mt-0.5" style={{ color: "var(--muted)" }}>{l.descripcion}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-full flex-shrink-0" style={{ background: l.desbloqueado ? "var(--accent-bg)" : "var(--surface2)", color: l.desbloqueado ? "var(--accent)" : "var(--muted)" }}>
                  <Zap size={11} /> +{l.xp}
                </span>
              </div>
              {l.objetivo > 1 && (
                <div className="mt-2.5">
                  <ProgressBar value={l.progreso} max={l.objetivo} label={l.nombre} />
                  <p className="text-[11px] mt-1 text-right" style={{ color: "var(--muted)" }}>{l.progreso} / {l.objetivo}</p>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
