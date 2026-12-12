import { useState } from "react";
import { BarChart3, BookOpenCheck, Library, CheckCheck, Heart, CalendarCheck, Flame, MessageSquare, TrendingUp, Bookmark, Compass } from "lucide-react";
import { LIST_OPTIONS } from "../../../constants/libraryMeta.js";
import { Card, SectionTitle, StatCard, EmptyState, ProgressBar } from "../ui.jsx";

const WEEKDAYS = ["L", "M", "X", "J", "V", "S", "D"];
const RANGES = [7, 14, 30, 90];

export default function StatsTab({ data, prefs }) {
  const [range, setRange] = useState(RANGES.includes(prefs.activityDays) ? prefs.activityDays : 14);
  if (!data) return <EmptyState icon={BarChart3}>No se pudieron cargar tus estadísticas.</EmptyState>;

  const { stats, actividad } = data;
  const serie = actividad.porDia.slice(-range);
  const maxDay = Math.max(1, ...serie.map(d => d.capitulos));
  const totalRange = serie.reduce((a, d) => a + d.capitulos, 0);
  const maxWeek = Math.max(1, ...actividad.porSemana);
  const maxGenre = Math.max(1, ...actividad.generos.map(g => g.cantidad));
  const fmt = (k) => new Date(`${k}T00:00:00`).toLocaleDateString("es-ES", { day: "numeric", month: "short" });

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2.5">
        <StatCard icon={BookOpenCheck} label="Capítulos leídos" value={stats.capitulos} />
        <StatCard icon={Library} label="Obras leídas" value={stats.obras} />
        <StatCard icon={CheckCheck} label="Completadas" value={stats.completadas} />
        <StatCard icon={Heart} label="Favoritos" value={stats.favoritos} />
        <StatCard icon={CalendarCheck} label="Días activos" value={stats.diasActivos} />
        <StatCard icon={Flame} label="Mejor racha" value={`${stats.rachaMejor} d`} hint={`Actual: ${stats.rachaActual} d`} />
        <StatCard icon={TrendingUp} label="Cap. por día activo" value={stats.promedioPorDia} hint={`Récord: ${stats.maxPorDia} en un día`} />
        <StatCard icon={MessageSquare} label="Comentarios" value={stats.comentarios} />
      </div>

      <Card>
        <SectionTitle icon={TrendingUp} right={<span className="text-xs font-semibold" style={{ color: "var(--accent)" }}>{totalRange} cap.</span>}>Evolución de actividad</SectionTitle>
        <div className="flex gap-1.5 mb-3">
          {RANGES.map(r => <button key={r} className="kv-chip flex-1" aria-pressed={range === r} onClick={() => setRange(r)}>{r} d</button>)}
        </div>
        <div className="kv-bars" role="img" aria-label={`Capítulos leídos por día durante los últimos ${range} días`}>
          {serie.map(d => <div key={d.fecha} title={`${fmt(d.fecha)}: ${d.capitulos}`} data-zero={d.capitulos === 0} style={{ height: `${Math.max(4, (d.capitulos / maxDay) * 100)}%` }} />)}
        </div>
        <div className="flex justify-between text-[10px] mt-1.5" style={{ color: "var(--muted)" }}><span>{fmt(serie[0].fecha)}</span><span>{fmt(serie[serie.length - 1].fecha)}</span></div>
      </Card>

      <Card>
        <SectionTitle icon={CalendarCheck}>Distribución por día de la semana</SectionTitle>
        <div className="kv-bars" style={{ height: 90 }}>
          {actividad.porSemana.map((n, i) => <div key={i} data-zero={n === 0} style={{ height: `${Math.max(4, (n / maxWeek) * 100)}%` }} title={`${n} capítulos`} />)}
        </div>
        <div className="flex gap-0.5 mt-1.5">{WEEKDAYS.map(d => <span key={d} className="flex-1 text-center text-[10px]" style={{ color: "var(--muted)" }}>{d}</span>)}</div>
      </Card>

      <Card>
        <SectionTitle icon={Bookmark}>Tu biblioteca</SectionTitle>
        <div className="space-y-2.5">
          {LIST_OPTIONS.map(({ key, label, Icon }) => (
            <div key={key} className="flex items-center gap-2.5">
              <Icon size={15} style={{ color: "var(--accent)", flex: "0 0 auto" }} />
              <span className="text-xs w-20 flex-shrink-0">{label}</span>
              <div className="flex-1"><ProgressBar value={stats.estados[key] || 0} max={Math.max(1, stats.obrasEnListas)} label={label} /></div>
              <span className="text-xs font-semibold w-6 text-right">{stats.estados[key] || 0}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <SectionTitle icon={Compass} right={<span className="text-xs" style={{ color: "var(--muted)" }}>{stats.generos} géneros</span>}>Géneros más frecuentes</SectionTitle>
        {actividad.generos.length === 0 ? (
          <p className="text-xs" style={{ color: "var(--muted)" }}>Lee o guarda obras para ver tus géneros.</p>
        ) : (
          <div className="space-y-2.5">
            {actividad.generos.slice(0, 8).map(g => (
              <div key={g.nombre} className="flex items-center gap-2.5">
                <span className="text-xs w-24 flex-shrink-0 truncate">{g.nombre}</span>
                <div className="flex-1"><ProgressBar value={g.cantidad} max={maxGenre} label={g.nombre} /></div>
                <span className="text-xs font-semibold w-6 text-right">{g.cantidad}</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      {actividad.obraTop && (
        <Card className="flex items-center gap-3">
          <Library size={18} style={{ color: "var(--accent)" }} />
          <div className="min-w-0"><p className="text-[11px]" style={{ color: "var(--muted)" }}>Obra más leída</p><p className="text-sm font-bold truncate">{actividad.obraTop.titulo}</p></div>
          <span className="ml-auto text-xs font-semibold flex-shrink-0">{actividad.obraTop.capitulos} cap.</span>
        </Card>
      )}
    </div>
  );
}
