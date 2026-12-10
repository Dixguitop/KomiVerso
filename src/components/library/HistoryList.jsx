import ProxyImg from "../common/ProxyImg.jsx";
import Btn from "../common/Btn.jsx";

export default function HistoryList({ history, onOpenManga, onResume }) {
  return (
    <div className="px-4 space-y-2">
      {history.length === 0 && <p className="text-sm" style={{ color: "var(--muted)" }}>Sin historial todavía.</p>}
      {history.map(h => (
        <div key={h.mangaId + h.chapterId} onClick={() => onOpenManga(h.mangaId)} className="flex gap-3 items-center p-2 rounded-xl cursor-pointer" style={{ background: "var(--surface)" }}>
          <ProxyImg src={h.cover} className="w-10 h-14 rounded-lg object-cover flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{h.mangaTitle}</p>
            <p className="text-xs" style={{ color: "var(--muted)" }}>Capítulo {h.chapterNum} · {h.percent}% leído</p>
          </div>
          <Btn size="sm" variant="outline" onClick={(e) => { e.stopPropagation(); onResume(h); }}>▶ Continuar</Btn>
        </div>
      ))}
    </div>
  );
}
