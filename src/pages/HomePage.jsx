import { useCallback } from "react";
import { RotateCcw, Clock, TrendingUp, Sparkles, Star, PlusCircle } from "lucide-react";
import { useT } from "../hooks/useT.js";
import { useAuth } from "../contexts/AuthContext.js";
import { useHomeShelves } from "../hooks/useHomeShelves.js";
import Btn from "../components/common/Btn.jsx";
import ShelfRow from "../components/common/ShelfRow.jsx";
import MangaCover from "../components/manga/MangaCover.jsx";
import CoverSkeletonRow from "../components/manga/CoverSkeletonRow.jsx";
import ContinueReadingCard from "../components/manga/ContinueReadingCard.jsx";
import LyriaState from "../components/lyria/LyriaState.jsx";
import WelcomeCard from "../components/lyria/WelcomeCard.jsx";

const SHELVES = [
  { id: "trending", titleKey: "trending", Icon: TrendingUp, seeAll: { sort: "followedCount" } },
  { id: "latest", titleKey: "recentlyUpdated", prefix: "🆕 ", Icon: Sparkles, seeAll: { sort: "latestUploadedChapter" } },
  { id: "topRated", titleKey: "topRated", Icon: Star, seeAll: { sort: "rating" } },
  { id: "manhwa", titleKey: "popularManhwa", Icon: TrendingUp, seeAll: { origin: "ko" } },
  { id: "newTitles", titleKey: "newTitles", prefix: "🆕 ", Icon: PlusCircle, seeAll: { sort: "createdAt" } },
];

export default function HomePage({ nav, history, onLoginRequest }) {
  const t = useT();
  const { user } = useAuth();
  const { shelves, failed, refreshing, load } = useHomeShelves();
  const openManga = useCallback((id) => nav("manga", id), [nav]);

  const continuing = history.slice(0, 15);

  if (failed && !shelves.trending && !shelves.latest) {
    return (
      <LyriaState scene="error" title={t("lyErrorTitle")} message={t("lyConnectError")}>
        <Btn size="sm" variant="outline" onClick={() => load()}>{t("retry")}</Btn>
      </LyriaState>
    );
  }

  return (
    <div className="pb-6 pt-2 kv-page-enter">
      {!user && <WelcomeCard onLogin={onLoginRequest} />}
      <div className="flex items-center justify-between px-4 mb-3">
        <span className="text-xs" style={{ color: "var(--muted)" }}>{refreshing ? t("searchingNews") : t("contentLoaded")}</span>
        <button onClick={() => load(true)} disabled={refreshing} className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium disabled:opacity-50" style={{ background: "var(--surface2)" }}>
          <RotateCcw size={13} className={refreshing ? "animate-spin" : ""} /> {t("update")}
        </button>
      </div>

      {continuing.length > 0 && (
        <ShelfRow title={t("continueReading")} icon={<Clock size={17} />}>
          {continuing.map((entry, i) => (
            <ContinueReadingCard key={entry.mangaId + entry.chapterId} entry={entry} onOpen={openManga} revealDelay={i * 40} />
          ))}
        </ShelfRow>
      )}

      {SHELVES.map(({ id, titleKey, prefix = "", Icon, seeAll }) => (
        <ShelfRow key={id} title={`${prefix}${t(titleKey)}`} icon={<Icon size={17} />} onSeeAll={() => nav("search", seeAll)} seeAllLabel={t("seeAll")}>
          {shelves[id] === undefined
            ? <CoverSkeletonRow />
            : shelves[id].map((m, i) => <MangaCover key={m.id} manga={m} onOpen={openManga} showStatus revealDelay={i * 35} />)}
        </ShelfRow>
      ))}
    </div>
  );
}
