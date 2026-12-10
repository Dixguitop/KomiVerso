import { ChevronLeft, ChevronRight } from "lucide-react";
import Btn from "../common/Btn.jsx";

export default function ReaderChapterNav({ prevChapter, nextChapter, onGoToChapter }) {
  return (
    <div className="flex items-center justify-between px-3 py-2 flex-shrink-0" style={{ background: "rgba(15,15,15,0.95)" }}>
      <Btn variant="surface" size="sm" disabled={!prevChapter} onClick={() => onGoToChapter(prevChapter)}><ChevronLeft size={14} /> Anterior</Btn>
      <span className="text-[10px]" style={{ color: "#888" }}>Atajos: ←/→ · f pantalla · h ocultar · d oscuro</span>
      <Btn variant="surface" size="sm" disabled={!nextChapter} onClick={() => onGoToChapter(nextChapter)}>Siguiente <ChevronRight size={14} /></Btn>
    </div>
  );
}
