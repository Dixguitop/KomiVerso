import { useEffect, useMemo, useRef, useState, memo } from "react";
import { Loader, ChevronRight, ImageOff, RefreshCw } from "lucide-react";
import { resolveAssetUrl } from "../../utils/assets.js";
import Btn from "../common/Btn.jsx";
import NovelText from "./NovelText.jsx";

const EAGER_COUNT = 3;
const NEAR_MARGIN = "150% 0px 150% 0px";

function ReaderMessage({ color, children }) {
  return (
    <div className="h-full flex flex-col items-center justify-center gap-3 px-6 text-center text-sm" style={{ color }}>
      {children}
    </div>
  );
}

const ReaderImage = memo(function ReaderImage({ src, idx, active, fit }) {
  const [status, setStatus] = useState("idle");
  const [tries, setTries] = useState(0);
  const url = useMemo(() => {
    const base = resolveAssetUrl(src);
    return tries ? `${base}${base.includes("?") ? "&" : "?"}kvr=${tries}` : base;
  }, [src, tries]);
  const loaded = status === "loaded";

  return (
    <div className={`kv-r-pg${loaded ? "" : " kv-r-pg--ph"}${fit === "height" ? " kv-r-pg--h" : ""}`} data-idx={idx}>
      {active && status !== "error" && (
        <img
          src={url} alt={`Página ${idx + 1}`} decoding="async" draggable={false}
          className={`kv-r-img${fit === "height" ? " kv-r-img--h" : ""}`}
          onLoad={() => setStatus("loaded")} onError={() => setStatus("error")}
        />
      )}
      {status === "error" && (
        <div className="kv-r-imgerr">
          <ImageOff size={26} />
          <span>No se pudo cargar la página {idx + 1}</span>
          <button type="button" className="kv-r-action" onClick={() => { setStatus("idle"); setTries(t => t + 1); }}><RefreshCw size={16} /><span>Reintentar</span></button>
        </div>
      )}
    </div>
  );
});

function VerticalImages({ imgs, fit, zoom, scrollRef }) {
  const [near, setNear] = useState(() => new Set(Array.from({ length: EAGER_COUNT }, (_, i) => i)));
  const innerRef = useRef(null);

  useEffect(() => {
    const root = scrollRef.current;
    const inner = innerRef.current;
    if (!root || !inner) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setNear(new Set(imgs.map((_, i) => i)));
      return undefined;
    }
    const io = new IntersectionObserver((entries) => {
      const add = [];
      for (const e of entries) if (e.isIntersecting) add.push(Number(e.target.dataset.idx));
      if (!add.length) return;
      setNear(prev => {
        let changed = false;
        const next = new Set(prev);
        for (const i of add) if (!next.has(i)) { next.add(i); changed = true; }
        return changed ? next : prev;
      });
    }, { root, rootMargin: NEAR_MARGIN });
    Array.from(inner.children).forEach(c => { if (c.dataset.idx !== undefined) io.observe(c); });
    return () => io.disconnect();
  }, [imgs, scrollRef]);

  const byHeight = fit === "height";
  return (
    <div ref={innerRef} className={`kv-r-inner${byHeight ? " kv-r-inner--h" : ""}`} style={byHeight ? undefined : { width: `${zoom * 100}%` }}>
      {imgs.map((src, i) => <ReaderImage key={`${i}:${src}`} src={src} idx={i} active={near.has(i)} fit={fit} />)}
    </div>
  );
}

export default function ReaderContent({
  pages, pageError, onRetry, imgs, isNovel, mode, fit, zoom, fontPx, serif,
  novelColor, filter, page, scrollRef, onScroll, nextChapter, onNextChapter, fg, fgMuted,
}) {
  if (pages === null) {
    return <div className="h-full flex items-center justify-center"><Loader className="animate-spin" style={{ color: fg }} /></div>;
  }

  if (pages === false) {
    return (
      <ReaderMessage color={fg}>
        <p>No se pudieron cargar las páginas.</p>
        {pageError && <p className="text-xs opacity-70">{pageError}</p>}
        <Btn size="sm" variant="outline" onClick={onRetry}>Reintentar</Btn>
      </ReaderMessage>
    );
  }

  if (imgs.length === 0) {
    return (
      <ReaderMessage color={fg}>
        <p>Este capítulo no tiene páginas disponibles.</p>
        <Btn size="sm" variant="outline" onClick={onRetry}>Reintentar</Btn>
      </ReaderMessage>
    );
  }

  const narrow = fit === "width";

  if (mode === "vertical") {
    return (
      <div ref={scrollRef} onScroll={onScroll} className="kv-r-scroll" style={{ filter, "--kv-zoom": zoom }}>
        {isNovel
          ? <div className="kv-r-novel"><NovelText paragraphs={pages.paragraphs} fontPx={fontPx} serif={serif} narrow={narrow} color={novelColor} /></div>
          : <VerticalImages imgs={imgs} fit={fit} zoom={zoom} scrollRef={scrollRef} />}
        <div className="kv-r-end" style={{ color: fg }}>
          {nextChapter
            ? <button type="button" className="kv-r-bigbtn" onClick={onNextChapter}>Siguiente capítulo <ChevronRight size={20} /></button>
            : <p style={{ color: fgMuted }}>Fin del capítulo</p>}
        </div>
      </div>
    );
  }

  if (isNovel) {
    return (
      <div key={page} className="kv-r-scroll kv-r-novel" style={{ filter }}>
        <NovelText paragraphs={imgs[page] || []} fontPx={fontPx} serif={serif} narrow={narrow} color={novelColor} />
      </div>
    );
  }

  const zoomed = zoom !== 1;
  let imgStyle;
  if (fit === "height") imgStyle = { height: `${zoom * 100}%`, width: "auto", maxWidth: "none" };
  else imgStyle = zoomed ? { width: `${zoom * 100}%`, height: "auto", maxWidth: "none", maxHeight: "none" } : { maxWidth: "100%", maxHeight: "100%" };

  return (
    <div className="kv-r-paged" style={{ filter }}>
      {imgs[page] && <img key={imgs[page]} src={resolveAssetUrl(imgs[page])} alt={`Página ${page + 1}`} draggable={false} decoding="async" className="kv-r-paged-img" style={imgStyle} />}
    </div>
  );
}
