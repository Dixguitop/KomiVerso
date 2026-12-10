import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useAuth } from "../contexts/AuthContext.js";
import { useTheme } from "../contexts/ThemeContext.js";
import { useReaderData } from "../hooks/useReaderData.js";
import { useReaderSettings } from "../hooks/useReaderSettings.js";
import { useReaderProgress } from "../hooks/useReaderProgress.js";
import { useAutoScroll } from "../hooks/useAutoScroll.js";
import { useReaderKeyboard } from "../hooks/useReaderKeyboard.js";
import { paginateNovel } from "../utils/novel.js";
import Modal from "../components/common/Modal.jsx";
import CommentsSection from "../components/comments/CommentsSection.jsx";
import ReaderHeader from "../components/reader/ReaderHeader.jsx";
import ReaderContent from "../components/reader/ReaderContent.jsx";
import ReaderProgressBar from "../components/reader/ReaderProgressBar.jsx";
import ReaderToolbar from "../components/reader/ReaderToolbar.jsx";
import ReaderChapterNav from "../components/reader/ReaderChapterNav.jsx";

const BASE_NOVEL_FONT_PX = 18;
const NOVEL_PAGE_BUDGET = 1600;
const PRELOAD_AHEAD = [1, 2];

function readerPalette(dark, sepia) {
  return {
    background: dark ? "#0a0a0a" : sepia ? "#F1E7D0" : "#fff",
    novelColor: dark ? "#e5e5e5" : sepia ? "#3b2f1e" : "#1a1a1a",
    fg: dark ? "#fff" : "#1a1a1a",
    fgMuted: dark ? "#888" : "#666",
  };
}

export default function ReaderPage({ target, nav, history, goBack }) {
  const { mangaId, chapterId, mangaTitle, cover } = target;
  const { user } = useAuth();
  const { readerPrefs } = useTheme();
  const { pages, pageError, chapters, bookmarks, retry, toggleBookmark } = useReaderData(mangaId, chapterId);
  const settings = useReaderSettings(readerPrefs);
  const { mode, direction, fit, zoom, dark, sepia, hideUI, setHideUI, quality, autoScroll, scrollSpeed, serif } = settings;
  const [page, setPage] = useState(0);
  const [showComments, setShowComments] = useState(false);
  const scrollRef = useRef(null);

  const isNovel = !!pages && pages.type === "novel";
  const fontPx = Math.round(BASE_NOVEL_FONT_PX * zoom);
  const novelPages = useMemo(
    () => (isNovel ? paginateNovel(pages.paragraphs || [], Math.round(NOVEL_PAGE_BUDGET / (zoom * zoom))) : []),
    [isNovel, pages, zoom]
  );
  const imgs = isNovel ? novelPages : pages ? (quality === "full" ? pages.full : pages.saver) || [] : [];

  const chapterIdx = chapters ? chapters.findIndex(c => c.id === chapterId) : -1;
  const currentChapter = chapters && chapterIdx >= 0 ? chapters[chapterIdx] : null;
  const nextChapter = chapters && chapterIdx > 0 ? chapters[chapterIdx - 1] : null;
  const prevChapter = chapters && chapterIdx >= 0 && chapterIdx < chapters.length - 1 ? chapters[chapterIdx + 1] : null;

  const { percent, save } = useReaderProgress({
    user, record: history.record, mangaId, chapterId, mangaTitle, cover, chapterNum: currentChapter?.chapter || "?",
  });

  const goPage = useCallback((delta) => setPage(p => Math.min(Math.max(p + delta, 0), imgs.length - 1)), [imgs.length]);

  useEffect(() => {
    if (!imgs.length || isNovel) return;
    PRELOAD_AHEAD.forEach(offset => {
      if (imgs[page + offset]) new Image().src = imgs[page + offset];
    });
  }, [page, imgs, isNovel]);

  useEffect(() => {
    if (mode === "paged") save(imgs.length ? Math.round(((page + 1) / imgs.length) * 100) : 0, page);
  }, [page, mode, imgs.length, save]);

  useEffect(() => {
    if (imgs.length && page > imgs.length - 1) setPage(imgs.length - 1);
  }, [imgs.length, page]);

  useAutoScroll(scrollRef, autoScroll && mode === "vertical", scrollSpeed);
  useReaderKeyboard({ mode, direction, goPage, setFullscreen: settings.setFullscreen, setHideUI, setDark: settings.setDark });

  const onScroll = () => {
    const el = scrollRef.current;
    if (!el || mode !== "vertical") return;
    const pct = Math.min(100, Math.round((el.scrollTop / (el.scrollHeight - el.clientHeight || 1)) * 100));
    save(pct, Math.round((pct / 100) * imgs.length));
  };

  const onPagedTap = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    if (x < r.width / 3) goPage(direction === "rtl" ? 1 : -1);
    else if (x > (2 * r.width) / 3) goPage(direction === "rtl" ? -1 : 1);
    else setHideUI(v => !v);
  };

  const goToChapter = (chapter) => {
    if (chapter) nav("reader", { mangaId, chapterId: chapter.id, mangaTitle, cover });
  };

  const palette = readerPalette(dark, sepia);
  const filter = sepia && !isNovel ? "sepia(0.4)" : "none";

  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ background: palette.background }}>
      {!hideUI && (
        <ReaderHeader
          title={mangaTitle}
          chapterNumber={currentChapter?.chapter}
          bookmarked={bookmarks.includes(page)}
          onBack={() => (goBack ? goBack() : nav("manga", mangaId))}
          onToggleBookmark={() => toggleBookmark(page)}
          onShowComments={() => setShowComments(true)}
          onHide={() => setHideUI(true)}
        />
      )}

      <div className="flex-1 overflow-hidden relative" onClick={() => hideUI && setHideUI(false)}>
        <ReaderContent
          pages={pages}
          pageError={pageError}
          onRetry={retry}
          imgs={imgs}
          isNovel={isNovel}
          mode={mode}
          fit={fit}
          zoom={zoom}
          fontPx={fontPx}
          serif={serif}
          novelColor={palette.novelColor}
          filter={filter}
          page={page}
          scrollRef={scrollRef}
          onScroll={onScroll}
          onPagedTap={onPagedTap}
          nextChapter={nextChapter}
          onNextChapter={() => goToChapter(nextChapter)}
          fg={palette.fg}
          fgMuted={palette.fgMuted}
        />
      </div>

      {!hideUI && (
        <>
          <ReaderProgressBar mode={mode} direction={direction} percent={percent} page={page} total={imgs.length} onGoPage={goPage} />
          <ReaderToolbar settings={settings} isNovel={isNovel} scrollRef={scrollRef} />
          <ReaderChapterNav prevChapter={prevChapter} nextChapter={nextChapter} onGoToChapter={goToChapter} />
        </>
      )}

      <Modal open={showComments} onClose={() => setShowComments(false)} title={`Comentarios · Cap. ${currentChapter?.chapter ?? ""}`} wide>
        <CommentsSection mangaId={mangaId} chapterId={chapterId} />
      </Modal>
    </div>
  );
}
