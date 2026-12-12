import { useState, useEffect, useMemo, useCallback } from "react";
import Toast from "../components/common/Toast.jsx";
import { useAuth } from "../contexts/AuthContext.js";
import { useT } from "../hooks/useT.js";
import { useMangaDetails } from "../hooks/useMangaDetails.js";
import { useChapterSelection } from "../hooks/useChapterSelection.js";
import { countChaptersByLang, filterChaptersByLang, sortChapters } from "../utils/chapters.js";
import MangaHero from "../components/manga/MangaHero.jsx";
import MangaBadges from "../components/manga/MangaBadges.jsx";
import MangaActions from "../components/manga/MangaActions.jsx";
import ChapterFilters from "../components/manga/ChapterFilters.jsx";
import ChapterTable from "../components/manga/ChapterTable.jsx";
import ChapterSelectionBar from "../components/manga/ChapterSelectionBar.jsx";
import RelatedManga from "../components/manga/RelatedManga.jsx";
import Btn from "../components/common/Btn.jsx";
import LyriaState from "../components/lyria/LyriaState.jsx";
import LyriaLoader from "../components/lyria/LyriaLoader.jsx";
import CommentsSection from "../components/comments/CommentsSection.jsx";

const SYNOPSIS_LIMIT = 500;
const TABS = ["capitulos", "similares", "comentarios"];

export default function MangaPage({ id, nav, library, onLoginRequest }) {
  const t = useT();
  const { user } = useAuth();
  const loggedIn = Boolean(user);
  const { manga, chapters, readChapters, setReadChapters, related } = useMangaDetails(id, loggedIn);
  const [tab, setTab] = useState("capitulos");
  const [chapLang, setChapLang] = useState("all");
  const [chapOrder, setChapOrder] = useState("desc");

  useEffect(() => { setChapLang("all"); }, [id, loggedIn]);

  const requireAuth = useCallback((action) => {
    if (!loggedIn) { onLoginRequest(); return; }
    action();
  }, [loggedIn, onLoginRequest]);

  const openChapter = useCallback((chapter) => {
    nav("reader", { mangaId: id, chapterId: chapter.id, mangaTitle: manga?.title, cover: manga?.cover });
  }, [nav, id, manga]);

  const openManga = useCallback((mangaId) => nav("manga", mangaId), [nav]);

  const [notice, setNotice] = useState(null);
  const notify = useCallback((text, kind = "ok") => setNotice({ text, kind, at: Date.now() }), []);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 2600);
    return () => clearTimeout(timer);
  }, [notice]);

  const resolveManga = useCallback(
    (mangaId) => (manga && String(mangaId) === String(id) ? { id: manga.id, title: manga.title, cover: manga.cover } : null),
    [manga, id]
  );

  const langCounts = useMemo(() => (chapters ? countChaptersByLang(chapters) : {}), [chapters]);
  const sortedChapters = useMemo(
    () => (chapters ? sortChapters(filterChaptersByLang(chapters, chapLang), chapOrder) : []),
    [chapters, chapLang, chapOrder]
  );

  const selection = useChapterSelection({
    mangaId: id, requireAuth, openChapter, setReadChapters, library, notify, resolveManga,
    orderedIds: sortedChapters.map(c => c.id),
  });

  if (manga === false) {
    return (
      <LyriaState scene="unavailable" title={t("lyUnavailableTitle")} message={t("lyUnavailableText")}>
        <Btn onClick={() => nav("search")}>{t("lySearchWorks")}</Btn>
        <Btn variant="outline" onClick={() => nav("home")}>{t("lyGoHome")}</Btn>
      </LyriaState>
    );
  }
  if (!manga) return <LyriaLoader variant="page" scene="reading" label={t("lyLoading")} />;

  const tabLabels = { capitulos: t("chapters"), similares: t("similar"), comentarios: t("comments") };
  const noChapters = chapters !== null && sortedChapters.length === 0;

  return (
    <div className="pb-8 kv-page-enter">
      <MangaHero manga={manga} />
      <MangaBadges manga={manga} />
      <MangaActions manga={manga} library={library} requireAuth={requireAuth} />

      <p className="px-4 mt-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{manga.synopsis ? manga.synopsis.slice(0, SYNOPSIS_LIMIT) : t("noSynopsis")}</p>

      <div className="flex gap-4 px-4 mt-5 border-b" style={{ borderColor: "var(--border)" }}>
        {TABS.map(tb => (
          <button key={tb} onClick={() => setTab(tb)} className="pb-2 text-sm font-medium" style={{ color: tab === tb ? "var(--accent)" : "var(--muted)", borderBottom: tab === tb ? "2px solid var(--accent)" : "2px solid transparent" }}>{tabLabels[tb]}</button>
        ))}
      </div>

      {tab === "capitulos" && (
        <div className="px-4 mt-3">
          {chapters !== null && chapters.length > 0 && (
            <ChapterFilters
              counts={langCounts}
              lang={chapLang}
              onLangChange={setChapLang}
              order={chapOrder}
              onToggleOrder={() => setChapOrder(o => (o === "desc" ? "asc" : "desc"))}
            />
          )}
          {chapters === null ? <LyriaLoader variant="inline" scene="reading" label={t("lyLoadingChapters")} />
            : noChapters ? <LyriaState scene="unavailable" compact message={t("noChapters")} />
            : <ChapterTable chapters={sortedChapters} readChapters={readChapters} selected={selection.selected} selectMode={selection.selectMode} handlers={selection} />}
        </div>
      )}

      {selection.selectMode && (
        <ChapterSelectionBar
          count={selection.selected.length}
          total={sortedChapters.length}
          allSelected={sortedChapters.length > 0 && selection.selected.length === sortedChapters.length}
          busy={selection.busy}
          currentStatus={library.statusOf(manga.id)}
          mangaTitle={manga.title}
          notice={notice}
          onToggleAll={() => selection.toggleAll(sortedChapters)}
          onMarkRead={() => selection.markSelected(true)}
          onMarkUnread={() => selection.markSelected(false)}
          onApplyList={selection.applyList}
          onExit={selection.exitSelection}
        />
      )}
      {!selection.selectMode && notice && <Toast kind={notice.kind}>{notice.text}</Toast>}

      {tab === "similares" && <RelatedManga related={related} onOpen={openManga} />}

      {tab === "comentarios" && <CommentsSection mangaId={id} onLoginRequest={onLoginRequest} />}
    </div>
  );
}
