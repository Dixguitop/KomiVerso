import { memo } from "react";
import Reveal from "../common/Reveal.jsx";
import ProxyImg from "../common/ProxyImg.jsx";
import { statusLabel } from "../../utils/format.js";

function MangaCover({ manga, onOpen, showStatus, revealDelay = 0 }) {
  return (
    <Reveal delay={revealDelay}>
      <div onClick={() => onOpen(manga.id)} className="cursor-pointer group flex-shrink-0" style={{ width: 132 }}>
        <div className="relative rounded-xl overflow-hidden" style={{ aspectRatio: "2/3", background: "var(--surface2)" }}>
          {manga.cover ? <ProxyImg src={manga.cover} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /> : <div className="w-full h-full flex items-center justify-center text-xs" style={{ color: "var(--muted)" }}>Sin portada</div>}
          {showStatus && <span className="absolute top-1.5 left-1.5 text-[10px] px-1.5 py-0.5 rounded-md font-semibold" style={{ background: "rgba(0,0,0,0.6)", color: "#fff" }}>{statusLabel(manga.status)}</span>}
        </div>
        <p className="text-xs mt-1.5 leading-tight line-clamp-2 font-medium">{manga.title}</p>
      </div>
    </Reveal>
  );
}

export default memo(MangaCover);
