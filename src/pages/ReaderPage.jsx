import { useState, useEffect, useLayoutEffect, useMemo, useRef, useCallback } from "react";
import { useAuth } from "../contexts/AuthContext.js";
import { useTheme } from "../contexts/ThemeContext.js";
import { useReaderData } from "../hooks/useReaderData.js";
import { useReaderSettings } from "../hooks/useReaderSettings.js";
import { useReaderProgress } from "../hooks/useReaderProgress.js";
import { useAutoScroll } from "../hooks/useAutoScroll.js";
import { useReaderKeyboard } from "../hooks/useReaderKeyboard.js";
import { useTapGesture } from "../hooks/useTapGesture.js";
import { paginateNovel } from "../utils/novel.js";
import { resolveAssetUrl } from "../utils/assets.js";
import Modal from "../components/common/Modal.jsx";
import CommentsSection from "../components/comments/CommentsSection.jsx";
import ReaderHeader from "../components/reader/ReaderHeader.jsx";
import ReaderContent from "../components/reader/ReaderContent.jsx";
import ReaderBottomBar from "../components/reader/ReaderBottomBar.jsx";
import ReaderSettingsSheet from "../components/reader/ReaderSettingsSheet.jsx";
import AutoScrollPill from "../components/reader/AutoScrollPill.jsx";
import "../styles/reader.css";

const BASE_NOVEL_FONT_PX = 18;
const NOVEL_PAGE_BUDGET = 1600;
const PRELOAD_AHEAD = [1, 2];
const PAGE_PROBE_RATIO = 0.35;

function readerPalette(dark, sepia) {
  return {
    background: dark ? "#0a0a0a" : sepia ? "#F1E7D0" : "#fff",
    novelColor: dark ? "#e5e5e5" : sepia ? "#3b2f1e" : "#1a1a1a",
    fg: dark ? "#fff" : "#1a1a1a",
    fgMuted: dark ? "#888" : "#666",
  };
}

function pageAtScroll(el) {
  const inner = el.firstElementChild;
  if (!inner || !inner.children.length) return 0;
  const probe = el.scrollTop + el.clientHeight * PAGE_PROBE_RATIO;
  const kids = inner.children;
  let lo = 0;
  let hi = kids.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (kids[mid].offsetTop <= probe) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

export default function ReaderPage({ target, nav, history, goBack }) {
  const { mangaId, chapterId, mangaTitle, cover } = target;
  const { user } = useAuth();
  const { readerPrefs, setReaderPrefs } = useTheme();
  const { pages, pageError, chapters, bookmarks, retry, toggleBookmark } = useReaderData(mangaId, chapterId);
  const settings = useReaderSettings(readerPrefs, setReaderPrefs);
  const { mode, direction, fit, zoom, dark, sepia, hideUI, setHideUI, quality, autoScroll, setAutoScroll, scrollSpeed, setScrollSpeed, serif } = settings;
  const [page, setPage] = useState(0);
  const [showComments, setShowComments] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [autoPaused, setAutoPaused] = useState(false);
  const scrollRef = useRef(null);
  const rootRef = useRef(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const scrollFrame = useRef(0);
  const pageRef = useRef(0);
  pageRef.current = page;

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

  const goPage = useCallback((delta) => setPage(p => Math.min(Math.max(p + delta, 0), Math.max(imgs.length - 1, 0))), [imgs.length]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const measure = () => {
      if (topRef.current) root.style.setProperty("--kv-top-h", `${topRef.current.offsetHeight}px`);
      if (bottomRef.current) root.style.setProperty("--kv-bottom-h", `${bottomRef.current.offsetHeight}px`);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return undefined;
    const ro = new ResizeObserver(measure);
    if (topRef.current) ro.observe(topRef.current);
    if (bottomRef.current) ro.observe(bottomRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!imgs.length || isNovel) return;
    PRELOAD_AHEAD.forEach(offset => {
      if (imgs[page + offset]) new Image().src = resolveAssetUrl(imgs[page + offset]);
    });
  }, [page, imgs, isNovel]);

  useEffect(() => {
    if (mode === "paged" && imgs.length) save(Math.round(((page + 1) / imgs.length) * 100), page);
  }, [page, mode, imgs.length, save]);

  useEffect(() => {
    if (imgs.length && page > imgs.length - 1) setPage(imgs.length - 1);
  }, [imgs.length, page]);

  const hasContent = imgs.length > 0;
  useEffect(() => {
    if (mode !== "vertical" || !hasContent || pageRef.current <= 0) return;
    const el = scrollRef.current;
    const target = el && el.firstElementChild && el.firstElementChild.children[pageRef.current];
    if (target) el.scrollTop = target.offsetTop;
  }, [mode, hasContent]);

  const stopAutoScroll = useCallback(() => setAutoScroll(false), [setAutoScroll]);
  useAutoScroll(scrollRef, autoScroll && !autoPaused && mode === "vertical" && hasContent, scrollSpeed, stopAutoScroll);
  useReaderKeyboard({ mode, direction, goPage, setFullscreen: settings.setFullscreen, setHideUI, setDark: settings.setDark });

  useEffect(() => () => cancelAnimationFrame(scrollFrame.current), []);

  const onScroll = useCallback(() => {
    if (scrollFrame.current) return;
    scrollFrame.current = requestAnimationFrame(() => {
      scrollFrame.current = 0;
      const el = scrollRef.current;
      if (!el) return;
      const max = el.scrollHeight - el.clientHeight;
      const pct = max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 0;
      const idx = isNovel ? 0 : Math.min(pageAtScroll(el), Math.max(imgs.length - 1, 0));
      setPage(idx);
      save(pct, idx);
    });
  }, [isNovel, imgs.length, save]);

  const onTap = useCallback((e) => {
    if (mode === "paged" && hasContent) {
      const r = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - r.left;
      if (x < r.width / 3) { goPage(direction === "rtl" ? 1 : -1); return; }
      if (x > (2 * r.width) / 3) { goPage(direction === "rtl" ? -1 : 1); return; }
    }
    setHideUI(v => !v);
  }, [mode, hasContent, direction, goPage, setHideUI]);
  const tapHandlers = useTapGesture(onTap);

  const goToChapter = (chapter) => {
    if (chapter) nav("reader", { mangaId, chapterId: chapter.id, mangaTitle, cover });
  };

  const scrollToEdge = (toEnd) => {
    if (mode === "paged") { setPage(toEnd ? Math.max(imgs.length - 1, 0) : 0); return; }
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: toEnd ? el.scrollHeight : 0, behavior: "smooth" });
  };

  const toggleAuto = (on) => {
    setAutoPaused(false);
    setAutoScroll(on);
  };

  const palette = readerPalette(dark, sepia);
  const filter = sepia && !isNovel ? "sepia(0.4)" : "none";
  const chapterNumber = currentChapter?.chapter;
  const barsHidden = hideUI && !sheetOpen;

  return (
    <div ref={rootRef} className="kv-r-root" style={{ background: palette.background }}>
      <div className="kv-r-stage" {...tapHandlers}>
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
          nextChapter={nextChapter}
          onNextChapter={() => goToChapter(nextChapter)}
          fg={palette.fg}
          fgMuted={palette.fgMuted}
        />
      </div>

      <ReaderHeader
        ref={topRef}
        hidden={barsHidden}
        title={mangaTitle}
        chapterNumber={chapterNumber}
        bookmarked={bookmarks.includes(page)}
        onBack={() => (goBack ? goBack() : nav("manga", mangaId))}
        onToggleBookmark={() => toggleBookmark(page)}
        onShowComments={() => setShowComments(true)}
        onOpenSettings={() => setSheetOpen(true)}
      />

      {autoScroll && mode === "vertical" && (
        <AutoScrollPill
          hidden={barsHidden}
          paused={autoPaused}
          speed={scrollSpeed}
          onTogglePause={() => setAutoPaused(v => !v)}
          onSpeed={setScrollSpeed}
          onStop={stopAutoScroll}
        />
      )}

      <ReaderBottomBar
        ref={bottomRef}
        hidden={barsHidden}
        mode={mode}
        direction={direction}
        percent={percent}
        page={page}
        total={imgs.length}
        chapterNumber={chapterNumber}
        prevChapter={prevChapter}
        nextChapter={nextChapter}
        onGoPage={goPage}
        onGoToChapter={goToChapter}
      />

      <ReaderSettingsSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        settings={settings}
        isNovel={isNovel}
        autoPaused={autoPaused}
        onAutoToggle={toggleAuto}
        onAutoPause={() => setAutoPaused(v => !v)}
        onGoStart={() => scrollToEdge(false)}
        onGoEnd={() => scrollToEdge(true)}
        onImmersive={() => { setSheetOpen(false); setHideUI(true); }}
      />

      <Modal open={showComments} onClose={() => setShowComments(false)} title={`Comentarios · Cap. ${chapterNumber ?? ""}`} wide>
        <CommentsSection mangaId={mangaId} chapterId={chapterId} />
      </Modal>
    </div>
  );
}
