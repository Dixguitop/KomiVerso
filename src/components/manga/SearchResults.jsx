import { useT } from "../../hooks/useT.js";
import Btn from "../common/Btn.jsx";
import LyriaState from "../lyria/LyriaState.jsx";
import MangaCover from "./MangaCover.jsx";

const SKELETON_SLOTS = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export default function SearchResults({ results, onRetry, onOpen }) {
  const t = useT();

  if (results === null) {
    return (
      <div className="grid grid-cols-3 gap-3">
        {SKELETON_SLOTS.map(i => <div key={i} className="rounded-xl animate-pulse" style={{ aspectRatio: "2/3", background: "var(--surface2)" }} />)}
      </div>
    );
  }

  if (results === "error") {
    return (
      <LyriaState scene="error" title={t("lyErrorTitle")} message={t("lyConnectError")}>
        <Btn size="sm" variant="outline" onClick={onRetry}>{t("retry")}</Btn>
      </LyriaState>
    );
  }

  if (results.length === 0) {
    return <LyriaState scene="noResults" title={t("lyNoResultsTitle")} message={t("lyNoResultsText")} />;
  }

  return (
    <div className="grid grid-cols-3 gap-x-3 gap-y-4">
      {results.map(m => <MangaCover key={m.id} manga={m} onOpen={onOpen} showStatus />)}
    </div>
  );
}
