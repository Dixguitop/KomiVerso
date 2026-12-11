import { forwardRef } from "react";
import { ChevronLeft, Bookmark, MessageCircle, SlidersHorizontal } from "lucide-react";

const ReaderHeader = forwardRef(function ReaderHeader({ title, chapterNumber, bookmarked, hidden, onBack, onToggleBookmark, onShowComments, onOpenSettings }, ref) {
  return (
    <header ref={ref} className={`kv-r-bar kv-r-bar--top${hidden ? " kv-r-bar--hidden" : ""}`} aria-hidden={hidden}>
      <div className="kv-r-row">
        <button type="button" className="kv-r-ib" onClick={onBack} aria-label="Volver"><ChevronLeft size={24} /></button>
        <div className="kv-r-title">
          <p className="kv-r-title-main">{title}</p>
          <p className="kv-r-title-sub">Cap. {chapterNumber ?? "…"}</p>
        </div>
        <button type="button" className="kv-r-ib" data-active={bookmarked} onClick={onToggleBookmark} aria-label="Marcador" aria-pressed={bookmarked}>
          <Bookmark size={21} fill={bookmarked ? "currentColor" : "none"} />
        </button>
        <button type="button" className="kv-r-ib" onClick={onShowComments} aria-label="Comentarios"><MessageCircle size={21} /></button>
        <button type="button" className="kv-r-ib" onClick={onOpenSettings} aria-label="Ajustes"><SlidersHorizontal size={21} /></button>
      </div>
    </header>
  );
});

export default ReaderHeader;
