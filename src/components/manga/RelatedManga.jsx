import { useT } from "../../hooks/useT.js";
import MangaCover from "./MangaCover.jsx";
import LyriaLoader from "../lyria/LyriaLoader.jsx";
import LyriaState from "../lyria/LyriaState.jsx";

const RELATED_VISIBLE = 9;

export default function RelatedManga({ related, onOpen }) {
  const t = useT();
  if (related === null) return <LyriaLoader variant="inline" />;
  if (related.length === 0) return <LyriaState scene="noResults" compact message={t("lyNoRelated")} />;

  return (
    <div className="px-4 mt-3 grid grid-cols-3 gap-x-3 gap-y-4">
      {related.slice(0, RELATED_VISIBLE).map((m, i) => <MangaCover key={m.id} manga={m} onOpen={onOpen} revealDelay={i * 40} />)}
    </div>
  );
}
