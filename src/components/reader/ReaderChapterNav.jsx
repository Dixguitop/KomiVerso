import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ReaderChapterNav({ prevChapter, nextChapter, chapterNumber, onGoToChapter }) {
  return (
    <div className="kv-r-nav">
      <button type="button" className="kv-r-navbtn" disabled={!prevChapter} onClick={() => onGoToChapter(prevChapter)}>
        <ChevronLeft size={20} /><span>Anterior</span>
      </button>
      <div className="kv-r-center">
        <b>Cap. {chapterNumber ?? "…"}</b>
      </div>
      <button type="button" className="kv-r-navbtn kv-r-navbtn--next" disabled={!nextChapter} onClick={() => onGoToChapter(nextChapter)}>
        <span>Siguiente</span><ChevronRight size={20} />
      </button>
    </div>
  );
}
