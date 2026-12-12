import { useState } from "react";
import { Heart, Bookmark } from "lucide-react";
import { LIST_OPTIONS, LIST_LABEL } from "../../constants/libraryMeta.js";
import { useT } from "../../hooks/useT.js";
import Btn from "../common/Btn.jsx";

export default function MangaActions({ manga, library, requireAuth }) {
  const t = useT();
  const [showListMenu, setShowListMenu] = useState(false);

  const status = library.statusOf(manga.id);
  const fav = library.isFav(manga.id);
  const mangaMini = { id: manga.id, title: manga.title, cover: manga.cover };

  const chooseStatus = (listKey) => {
    library.setStatus(mangaMini, listKey);
    setShowListMenu(false);
  };

  return (
    <div className="px-4 mt-4 flex gap-2">
      <Btn onClick={() => requireAuth(() => library.toggleFavorite(mangaMini))} variant={fav ? "solid" : "outline"} className="flex-1"><Heart size={15} fill={fav ? "currentColor" : "none"} /> {fav ? t("inFavorites") : t("favorite")}</Btn>
      <div className="relative flex-1">
        <Btn onClick={() => requireAuth(() => setShowListMenu(v => !v))} variant="outline" className="w-full"><Bookmark size={15} /> {status ? LIST_LABEL[status] : t("addToList")}</Btn>
        {showListMenu && (
          <div className="absolute z-20 top-full mt-1 left-0 right-0 rounded-xl overflow-hidden shadow-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            {LIST_OPTIONS.map(({ key, label, Icon }) => (
              <button key={key} onClick={() => chooseStatus(key)} className="w-full text-left px-3 py-2.5 text-xs flex items-center gap-2" style={{ background: status === key ? "var(--accent-bg)" : "transparent", color: status === key ? "var(--accent)" : "var(--text)" }}><Icon size={14} /> {label}</button>
            ))}
            {status && <button onClick={() => chooseStatus(null)} className="w-full text-left px-3 py-2 text-xs" style={{ color: "#EF4444" }}>{t("removeFromLists")}</button>}
          </div>
        )}
      </div>
    </div>
  );
}
