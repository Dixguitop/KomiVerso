import { useT } from "../../hooks/useT.js";
import Btn from "../common/Btn.jsx";
import LyriaState from "../lyria/LyriaState.jsx";

// Estado vacío de la biblioteca según la pestaña: favoritos, historial o una lista de estado.
const COPY = {
  favoritos: { scene: "empty", title: "lyEmptyFavTitle", text: "lyEmptyFavText" },
  historial: { scene: "reading", title: "lyEmptyHistoryTitle", text: "lyEmptyHistoryText" },
  lista: { scene: "empty", title: "lyEmptyListTitle", text: "lyEmptyListText" },
};

export default function LibraryEmpty({ tab, onExplore }) {
  const t = useT();
  const c = COPY[tab] || COPY.lista;
  return (
    <LyriaState scene={c.scene} title={t(c.title)} message={t(c.text)}>
      <Btn size="sm" onClick={onExplore}>{t("lyExplore")}</Btn>
    </LyriaState>
  );
}
