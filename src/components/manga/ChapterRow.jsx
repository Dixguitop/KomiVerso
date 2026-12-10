import { memo } from "react";
import { Check } from "lucide-react";
import { formatDate } from "../../utils/format.js";

function ChapterRow({ chapter, read, marked, selectMode, onPressStart, onPressEnd, onPressMove, onRowClick }) {
  return (
    <tr
      onClick={() => onRowClick(chapter)}
      onMouseDown={() => onPressStart(chapter.id)}
      onMouseUp={onPressEnd}
      onMouseLeave={onPressEnd}
      onTouchStart={(e) => onPressStart(chapter.id, e)}
      onTouchMove={onPressMove}
      onTouchEnd={onPressEnd}
      className="cursor-pointer select-none"
      style={{ borderTop: "1px solid var(--border)", background: marked ? "var(--surface2)" : "transparent" }}
    >
      {selectMode && (
        <td className="py-2.5">
          <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ border: marked ? "none" : "1px solid var(--muted)", background: marked ? "var(--accent)" : "transparent" }}>
            {marked && <Check size={11} color="#fff" strokeWidth={3} />}
          </div>
        </td>
      )}
      <td className="py-2.5" style={{ color: read ? "var(--muted)" : "var(--text)" }}>Cap. {chapter.chapter ?? "—"}{chapter.title ? ` · ${chapter.title.slice(0, 24)}` : ""}</td>
      <td className="uppercase text-xs" style={{ color: "var(--muted)" }}>{chapter.lang}</td>
      <td className="text-xs" style={{ color: "var(--muted)" }}>{formatDate(chapter.readableAt)}</td>
      <td className="text-right">{read ? "✅" : "🟢"}</td>
    </tr>
  );
}

export default memo(ChapterRow);
