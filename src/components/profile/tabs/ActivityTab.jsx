import { useMemo } from "react";
import { Activity, History, Play, BookOpenCheck } from "lucide-react";
import ProxyImg from "../../common/ProxyImg.jsx";
import ReadStateIcon from "../../common/ReadStateIcon.jsx";
import { Card, SectionTitle, EmptyState, IconBadge } from "../ui.jsx";

function dayLabel(date) {
  const d = new Date(date);
  const start = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diff = Math.round((start(new Date()) - start(d)) / 86400000);
  if (diff === 0) return "Hoy";
  if (diff === 1) return "Ayer";
  return d.toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });
}

export default function ActivityTab({ data, history, prefs, nav }) {
  const groups = useMemo(() => {
    const items = (data?.actividad?.recientes || []).slice(0, prefs.recentLimit);
    const map = new Map();
    for (const it of items) {
      const label = dayLabel(it.leidoEn);
      if (!map.has(label)) map.set(label, []);
      map.get(label).push(it);
    }
    return [...map.entries()];
  }, [data, prefs.recentLimit]);

  // Obras consultadas hace poco en este dispositivo (historial de lectura local, con su progreso).
  const consulted = useMemo(() => {
    const seen = new Set();
    return history.filter(h => (seen.has(h.mangaId) ? false : seen.add(h.mangaId))).slice(0, 10);
  }, [history]);

  return (
    <div className="space-y-5">
      <section>
        <SectionTitle icon={History}>Obras recientes</SectionTitle>
        {consulted.length === 0 ? (
          <EmptyState icon={History} scene="reading">Aún no has abierto ninguna obra en este dispositivo.</EmptyState>
        ) : (
          <div className="kv-hscroll">
            {consulted.map(h => (
              <button
                key={h.mangaId}
                onClick={() => nav("reader", { mangaId: h.mangaId, chapterId: h.chapterId, mangaTitle: h.mangaTitle, cover: h.cover })}
                className="flex-shrink-0 w-28 text-left"
              >
                <div className="relative w-28 h-40 rounded-xl overflow-hidden" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>
                  <ProxyImg src={h.cover} className="w-full h-full object-cover" />
                  <span className="absolute bottom-1.5 right-1.5 kv-badge w-7 h-7 rounded-full" style={{ background: "var(--surface)" }}><Play size={13} /></span>
                </div>
                <p className="text-xs font-semibold mt-1.5 line-clamp-2">{h.mangaTitle}</p>
                <p className="text-[10px]" style={{ color: "var(--muted)" }}>Cap. {h.chapterNum} · {h.percent}%</p>
              </button>
            ))}
          </div>
        )}
      </section>

      <section>
        <SectionTitle icon={Activity}>Capítulos leídos</SectionTitle>
        {groups.length === 0 ? (
          <EmptyState icon={BookOpenCheck} scene="empty">Tus capítulos leídos aparecerán aquí.</EmptyState>
        ) : (
          <div className="space-y-4">
            {groups.map(([label, items]) => (
              <div key={label}>
                <p className="text-[11px] font-semibold uppercase tracking-wide mb-1.5 capitalize" style={{ color: "var(--muted)" }}>{label}</p>
                <Card className="!p-0 overflow-hidden">
                  {items.map((it, i) => (
                    <button key={it.chapterId} onClick={() => nav("manga", it.mangaId)} className="w-full flex items-center gap-3 p-2.5 text-left" style={{ borderTop: i ? "1px solid var(--border)" : "none" }}>
                      {it.cover ? <ProxyImg src={it.cover} className="w-10 h-14 rounded-lg object-cover flex-shrink-0" /> : <IconBadge icon={BookOpenCheck} size={40} iconSize={18} locked />}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate">{it.titulo}</p>
                        <p className="text-[11px]" style={{ color: "var(--muted)" }}>
                          {it.capitulo != null ? `Capítulo ${it.capitulo}` : "Capítulo"} · {new Date(it.leidoEn).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                      <ReadStateIcon read />
                    </button>
                  ))}
                </Card>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
