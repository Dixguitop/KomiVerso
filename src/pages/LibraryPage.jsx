import { useState, useCallback } from "react";
import { Library } from "lucide-react";
import { useAuth } from "../contexts/AuthContext.js";
import { useTheme } from "../contexts/ThemeContext.js";
import LoginPrompt from "../components/common/LoginPrompt.jsx";
import LibraryTabs from "../components/library/LibraryTabs.jsx";
import HistoryList from "../components/library/HistoryList.jsx";
import LibraryList from "../components/library/LibraryList.jsx";
import LibraryGrid from "../components/library/LibraryGrid.jsx";

export default function LibraryPage({ library, history, nav, onLoginRequest }) {
  const { user } = useAuth();
  const { libraryView, coverSize } = useTheme();
  const [tab, setTab] = useState("favoritos");

  const openManga = useCallback((id) => nav("manga", id), [nav]);
  const resume = useCallback((h) => nav("reader", { mangaId: h.mangaId, chapterId: h.chapterId, mangaTitle: h.mangaTitle, cover: h.cover }), [nav]);

  if (!user) {
    return <LoginPrompt icon={Library} message="Inicia sesión para guardar tu biblioteca, favoritos e historial." onLoginRequest={onLoginRequest} />;
  }

  const size = coverSize || "md";
  const ListComponent = libraryView === "list" ? LibraryList : LibraryGrid;

  return (
    <div className="pt-3 pb-8">
      <h1 className="px-4 font-bold text-lg mb-3">Mi biblioteca</h1>
      <LibraryTabs active={tab} onChange={setTab} />
      {tab === "historial"
        ? <HistoryList history={history} onOpenManga={openManga} onResume={resume} />
        : <ListComponent items={library.lib[tab]} coverSize={size} onOpenManga={openManga} />}
    </div>
  );
}
