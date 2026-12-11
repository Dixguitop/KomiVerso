import { forwardRef } from "react";
import ReaderProgressBar from "./ReaderProgressBar.jsx";
import ReaderChapterNav from "./ReaderChapterNav.jsx";

const ReaderBottomBar = forwardRef(function ReaderBottomBar({ hidden, mode, direction, percent, page, total, chapterNumber, prevChapter, nextChapter, onGoPage, onGoToChapter }, ref) {
  return (
    <footer ref={ref} className={`kv-r-bar kv-r-bar--bottom${hidden ? " kv-r-bar--hidden" : ""}`} aria-hidden={hidden}>
      <ReaderProgressBar mode={mode} direction={direction} percent={percent} page={page} total={total} onGoPage={onGoPage} />
      <ReaderChapterNav prevChapter={prevChapter} nextChapter={nextChapter} chapterNumber={chapterNumber} onGoToChapter={onGoToChapter} />
    </footer>
  );
});

export default ReaderBottomBar;
