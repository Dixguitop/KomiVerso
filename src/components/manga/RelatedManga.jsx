import { Loader } from "lucide-react";
import MangaCover from "./MangaCover.jsx";

const RELATED_VISIBLE = 9;

export default function RelatedManga({ related, onOpen }) {
  return (
    <div className="px-4 mt-3 grid grid-cols-3 gap-x-3 gap-y-4">
      {related === null ? <Loader className="animate-spin" size={20} /> : related.length === 0 ? <p className="text-sm col-span-3" style={{ color: "var(--muted)" }}>Sin recomendaciones aún.</p> :
        related.slice(0, RELATED_VISIBLE).map((m, i) => <MangaCover key={m.id} manga={m} onOpen={onOpen} revealDelay={i * 40} />)}
    </div>
  );
}
