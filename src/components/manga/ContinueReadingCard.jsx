import Reveal from "../common/Reveal.jsx";
import ProxyImg from "../common/ProxyImg.jsx";

export default function ContinueReadingCard({ entry, onOpen, revealDelay }) {
  return (
    <Reveal delay={revealDelay}>
      <div onClick={() => onOpen(entry.mangaId)} className="cursor-pointer flex-shrink-0" style={{ width: 132 }}>
        <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "2/3", background: "var(--surface2)" }}>
          {entry.cover && <ProxyImg src={entry.cover} className="w-full h-full object-cover" />}
          <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: "rgba(0,0,0,0.4)" }}>
            <div className="h-full" style={{ width: `${entry.percent || 0}%`, background: "var(--accent)" }} />
          </div>
        </div>
        <p className="text-xs mt-1.5 leading-tight line-clamp-1 font-medium">{entry.mangaTitle}</p>
        <p className="text-[10px]" style={{ color: "var(--muted)" }}>Cap. {entry.chapterNum} · {entry.percent || 0}%</p>
      </div>
    </Reveal>
  );
}
