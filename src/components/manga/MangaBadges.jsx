import { ORIGIN_LABELS } from "../../constants/catalog.js";
import { statusLabel } from "../../utils/format.js";

const BADGE_STYLE = { background: "var(--surface2)" };

export default function MangaBadges({ manga }) {
  return (
    <>
      <div className="px-4 mt-3 flex flex-wrap gap-1.5">
        <span className="text-[11px] px-2 py-1 rounded-md font-medium" style={BADGE_STYLE}>{statusLabel(manga.status)}</span>
        {manga.year && <span className="text-[11px] px-2 py-1 rounded-md font-medium" style={BADGE_STYLE}>{manga.year}</span>}
        {manga.demographic && <span className="text-[11px] px-2 py-1 rounded-md font-medium capitalize" style={BADGE_STYLE}>{manga.demographic}</span>}
        <span className="text-[11px] px-2 py-1 rounded-md font-medium" style={BADGE_STYLE}>{ORIGIN_LABELS[manga.origin] || manga.origin}</span>
      </div>

      <div className="px-4 mt-3 flex flex-wrap gap-1.5">
        {manga.tags.slice(0, 6).map(tag => <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full" style={{ border: "1px solid var(--border)", color: "var(--muted)" }}>{tag}</span>)}
      </div>
    </>
  );
}
