import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ReaderProgressBar({ mode, direction, percent, page, total, onGoPage }) {
  if (mode === "paged") {
    return (
      <div className="flex items-center gap-2 px-3 py-2 flex-shrink-0" style={{ background: "rgba(20,20,20,0.9)" }}>
        <button onClick={() => onGoPage(direction === "rtl" ? 1 : -1)} className="text-white"><ChevronLeft size={18} /></button>
        <div className="flex-1 h-1 rounded-full" style={{ background: "#333" }}><div className="h-full rounded-full" style={{ width: `${((page + 1) / (total || 1)) * 100}%`, background: "var(--accent)" }} /></div>
        <span className="text-white text-xs w-14 text-center">{page + 1}/{total}</span>
        <button onClick={() => onGoPage(direction === "rtl" ? -1 : 1)} className="text-white"><ChevronRight size={18} /></button>
      </div>
    );
  }

  return (
    <div className="px-3 py-1.5 flex items-center gap-2 flex-shrink-0" style={{ background: "rgba(20,20,20,0.9)" }}>
      <div className="flex-1 h-1 rounded-full" style={{ background: "#333" }}><div className="h-full rounded-full" style={{ width: `${percent}%`, background: "var(--accent)" }} /></div>
      <span className="text-white text-xs w-10 text-right">{percent}%</span>
    </div>
  );
}
