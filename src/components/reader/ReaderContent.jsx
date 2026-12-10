import { Loader, ChevronRight } from "lucide-react";
import { resolveAssetUrl } from "../../utils/assets.js";
import Btn from "../common/Btn.jsx";
import NovelText from "./NovelText.jsx";

function ReaderMessage({ color, children }) {
  return (
    <div className="h-full flex flex-col items-center justify-center gap-3 px-6 text-center text-sm" style={{ color }}>
      {children}
    </div>
  );
}

export default function ReaderContent({
  pages, pageError, onRetry, imgs, isNovel, mode, fit, zoom, fontPx, serif,
  novelColor, filter, page, scrollRef, onScroll, onPagedTap, nextChapter, onNextChapter, fg, fgMuted,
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
      <div ref={scrollRef} onScroll={onScroll} className="h-full overflow-y-auto" style={{ filter }}>
        {isNovel
          ? <NovelText paragraphs={pages.paragraphs} fontPx={fontPx} serif={serif} narrow={narrow} color={novelColor} />
          : imgs.map((src, i) => <img key={i} src={resolveAssetUrl(src)} loading={i < 3 ? "eager" : "lazy"} decoding="async" className="w-full block mx-auto" style={{ maxWidth: narrow ? "100%" : "none", height: fit === "height" ? "100vh" : "auto", transform: `scale(${zoom})`, transformOrigin: "top center" }} />)}
        <div className="text-center py-8 text-sm" style={{ color: fg }}>
          {nextChapter ? <Btn onClick={onNextChapter}>Siguiente capítulo <ChevronRight size={15} /></Btn> : <p style={{ color: fgMuted }}>Fin del capítulo</p>}
        </div>
      </div>
    );
  }

  if (isNovel) {
    return (
      <div key={page} className="h-full overflow-y-auto select-none" onClick={onPagedTap}>
        <NovelText paragraphs={imgs[page] || []} fontPx={fontPx} serif={serif} narrow={narrow} color={novelColor} />
      </div>
    );
  }

  return (
    <div className="h-full flex items-center justify-center touch-pan-x select-none" style={{ filter }} onClick={onPagedTap}>
      {imgs[page] && <img src={resolveAssetUrl(imgs[page])} className="max-h-full mx-auto" style={{ maxWidth: narrow ? "100%" : "none", objectFit: "contain", transform: `scale(${zoom})` }} />}
    </div>
  );
}
