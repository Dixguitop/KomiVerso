import {
  List as ListIcon, Grid, ZoomIn, ZoomOut, RotateCcw, Maximize, Minimize, Moon, Coffee,
  Type, Download, Play, Pause, ArrowUp, ArrowDown,
} from "lucide-react";
import ReaderButton from "./ReaderButton.jsx";

const ICON_SIZE = 15;
const SWAP_ICON = <span style={{ fontSize: 13 }}>⇄</span>;

function fitLabel(isNovel, fit) {
  if (isNovel) return fit === "width" ? "Columna" : "Ancho";
  return fit === "width" ? "Ancho" : "Alto";
}

export default function ReaderToolbar({ settings: s, isNovel, scrollRef }) {
  const scrollTo = (toEnd) => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: toEnd ? el.scrollHeight : 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="flex items-center gap-1 px-2 py-2 overflow-x-auto flex-shrink-0" style={{ background: "rgba(15,15,15,0.95)" }}>
        <ReaderButton active={s.mode === "vertical"} onClick={() => s.setMode("vertical")} icon={<ListIcon size={ICON_SIZE} />} label="Vertical" />
        <ReaderButton active={s.mode === "paged"} onClick={() => s.setMode("paged")} icon={<Grid size={ICON_SIZE} />} label="Página" />
        <ReaderButton active={s.direction === "rtl"} onClick={() => s.setDirection(d => (d === "rtl" ? "ltr" : "rtl"))} icon={SWAP_ICON} label={s.direction === "rtl" ? "Der→Izq" : "Izq→Der"} />
        <ReaderButton onClick={() => s.setZoom(z => Math.min(z + 0.2, 2.5))} icon={<ZoomIn size={ICON_SIZE} />} label={isNovel ? "Texto+" : "Zoom+"} />
        <ReaderButton onClick={() => s.setZoom(z => Math.max(z - 0.2, 0.5))} icon={<ZoomOut size={ICON_SIZE} />} label={isNovel ? "Texto-" : "Zoom-"} />
        <ReaderButton onClick={() => s.setZoom(1)} icon={<RotateCcw size={ICON_SIZE} />} label="Reset" />
        <ReaderButton active={s.fit === "width"} onClick={() => s.setFit(f => (f === "width" ? "height" : "width"))} icon={<Maximize size={ICON_SIZE} />} label={fitLabel(isNovel, s.fit)} />
        <ReaderButton active={s.dark} onClick={() => s.setDark(v => !v)} icon={<Moon size={ICON_SIZE} />} label="Oscuro" />
        <ReaderButton active={s.sepia} onClick={() => s.setSepia(v => !v)} icon={<Coffee size={ICON_SIZE} />} label="Sepia" />
        {isNovel
          ? <ReaderButton active={s.serif} onClick={() => s.setSerif(v => !v)} icon={<Type size={ICON_SIZE} />} label={s.serif ? "Serif" : "Sans"} />
          : <ReaderButton active={s.quality === "saver"} onClick={() => s.setQuality(q => (q === "full" ? "saver" : "full"))} icon={<Download size={ICON_SIZE} />} label={s.quality === "full" ? "Alta cal." : "Ahorro"} />}
        <ReaderButton active={s.autoScroll} onClick={() => s.setAutoScroll(v => !v)} icon={s.autoScroll ? <Pause size={ICON_SIZE} /> : <Play size={ICON_SIZE} />} label="Auto" />
        <ReaderButton onClick={() => s.setFullscreen(v => !v)} icon={s.fullscreen ? <Minimize size={ICON_SIZE} /> : <Maximize size={ICON_SIZE} />} label="Pantalla" />
        <ReaderButton onClick={() => scrollTo(false)} icon={<ArrowUp size={ICON_SIZE} />} label="Arriba" />
        <ReaderButton onClick={() => scrollTo(true)} icon={<ArrowDown size={ICON_SIZE} />} label="Final" />
      </div>
      {s.autoScroll && (
        <div className="px-3 py-1.5 flex items-center gap-2 flex-shrink-0" style={{ background: "rgba(15,15,15,0.95)" }}>
          <span className="text-[10px] text-white">Velocidad</span>
          <input type="range" min="5" max="90" value={s.scrollSpeed} onChange={e => s.setScrollSpeed(+e.target.value)} className="flex-1" />
        </div>
      )}
    </>
  );
}
