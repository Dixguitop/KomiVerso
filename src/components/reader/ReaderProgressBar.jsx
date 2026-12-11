import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ReaderProgressBar({ mode, direction, percent, page, total, onGoPage }) {
  const paged = mode === "paged";
  const fraction = paged ? (page + 1) / (total || 1) : percent / 100;

  return (
    <div className="kv-r-progress">
      {paged && (
        <button type="button" className="kv-r-ib" onClick={() => onGoPage(direction === "rtl" ? 1 : -1)} aria-label="Página anterior"><ChevronLeft size={22} /></button>
      )}
      <div className="kv-r-track"><div className="kv-r-fill" style={{ transform: `scaleX(${Math.min(1, Math.max(0, fraction))})` }} /></div>
      <span className="kv-r-count">{paged ? `${page + 1}/${total}` : `${percent}%`}</span>
      {paged && (
        <button type="button" className="kv-r-ib" onClick={() => onGoPage(direction === "rtl" ? -1 : 1)} aria-label="Página siguiente"><ChevronRight size={22} /></button>
      )}
    </div>
  );
}
