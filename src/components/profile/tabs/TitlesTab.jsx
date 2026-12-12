import { useState } from "react";
import { Award, Check, Lock, Loader2 } from "lucide-react";
import { useAuth } from "../../../contexts/AuthContext.js";
import { Card, SectionTitle, IconBadge, ProgressBar, EmptyState } from "../ui.jsx";
import { categoryIcon } from "../iconMap.js";

export default function TitlesTab({ user, data }) {
  const { updateProfile } = useAuth();
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState("");
  const active = user.activeTitle || null;

  // Sin conexión con el servidor se muestran al menos los títulos ya ganados.
  const titles = data?.titulos?.length
    ? data.titulos
    : (user.titles || []).map(nombre => ({ id: nombre, nombre, categoria: "lectura", descripcion: "Título desbloqueado", objetivo: 1, progreso: 1, desbloqueado: true }));

  const sorted = [...titles].sort((a, b) => Number(b.desbloqueado) - Number(a.desbloqueado) || b.progreso / b.objetivo - a.progreso / a.objetivo);
  const unlocked = sorted.filter(t => t.desbloqueado).length;

  const equip = async (title) => {
    setBusy(title.nombre);
    setError("");
    try {
      await updateProfile({ activeTitle: active === title.nombre ? null : title.nombre });
    } catch (e) {
      setError(e.message || "No se pudo cambiar el título");
    } finally {
      setBusy(null);
    }
  };

  if (!sorted.length) return <EmptyState icon={Award} scene="empty">Lee capítulos para desbloquear tus primeros títulos.</EmptyState>;

  return (
    <div className="space-y-3">
      <Card accent className="flex items-center gap-3">
        <IconBadge icon={Award} size={44} iconSize={22} />
        <div className="flex-1 min-w-0">
          <p className="text-[11px]" style={{ color: "var(--muted)" }}>Título equipado</p>
          <p className="font-bold truncate">{active || "Ninguno"}</p>
        </div>
        <span className="text-xs font-semibold" style={{ color: "var(--accent)" }}>{unlocked}/{sorted.length}</span>
      </Card>

      {error && <p className="text-xs px-1" role="alert" style={{ color: "var(--accent)" }}>{error}</p>}

      <SectionTitle icon={Award}>Todos los títulos</SectionTitle>
      <div className="space-y-2.5">
        {sorted.map(t => {
          const Icon = categoryIcon(t.categoria);
          const isActive = active === t.nombre;
          return (
            <Card key={t.id} className="!p-3" style={isActive ? { borderColor: "var(--accent)" } : undefined}>
              <div className="flex items-center gap-3">
                <IconBadge icon={t.desbloqueado ? Icon : Lock} size={40} iconSize={18} locked={!t.desbloqueado} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold leading-tight" style={{ color: t.desbloqueado ? "var(--text)" : "var(--muted)" }}>{t.nombre}</p>
                  <p className="text-[11px] leading-snug mt-0.5" style={{ color: "var(--muted)" }}>{t.descripcion}</p>
                </div>
                {t.desbloqueado && (
                  <button
                    onClick={() => equip(t)}
                    disabled={busy !== null}
                    aria-pressed={isActive}
                    className="kv-chip flex items-center gap-1.5 flex-shrink-0"
                  >
                    {busy === t.nombre ? <Loader2 size={14} className="animate-spin" /> : isActive ? <Check size={14} /> : null}
                    {isActive ? "Equipado" : "Equipar"}
                  </button>
                )}
              </div>
              {!t.desbloqueado && (
                <div className="mt-2.5">
                  <ProgressBar value={t.progreso} max={t.objetivo} label={t.nombre} />
                  <p className="text-[11px] mt-1 text-right" style={{ color: "var(--muted)" }}>{t.progreso} / {t.objetivo}</p>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
