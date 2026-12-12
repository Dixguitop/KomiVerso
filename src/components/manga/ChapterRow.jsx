import { memo } from "react";
import { Check } from "lucide-react";
import { formatDate } from "../../utils/format.js";
import ReadStateIcon from "../common/ReadStateIcon.jsx";

function ChapterRow({ chapter, read, marked, selectMode, onPressStart, onPressEnd, onPressMove, onRowClick, onContextMenu }) {
  return (
    <tr
      onClick={(e) => onRowClick(chapter, e)}
      onPointerDown={(e) => onPressStart(chapter, e)}
      onPointerMove={onPressMove}
      onPointerUp={onPressEnd}
      onPointerCancel={onPressEnd}
      onPointerLeave={onPressEnd}
      onContextMenu={onContextMenu}
      aria-selected={selectMode ? marked : undefined}
      className="cursor-pointer select-none transition-colors"
      style={{
        borderTop: "1px solid var(--border)",
        background: marked ? "var(--accent-bg)" : "transparent",
        boxShadow: marked ? "inset 3px 0 0 var(--accent)" : "none",
        WebkitTouchCallout: "none",
        WebkitUserSelect: "none",
      }}
    >
      {selectMode && (
        <td className="py-3 pl-2 pr-1 w-9">
          <div
            className="w-5 h-5 rounded-full flex items-center justify-center transition-all"
            style={{ border: marked ? "1px solid var(--accent)" : "1.5px solid var(--muted)", background: marked ? "var(--accent)" : "transparent" }}
          >
            {marked && <Check size={12} color="var(--on-accent)" strokeWidth={3} />}
          </div>
        </td>
      )}
      <td className="py-3" style={{ color: read ? "var(--muted)" : "var(--text)", minHeight: 48 }}>Cap. {chapter.chapter ?? "—"}{chapter.title ? ` · ${chapter.title.slice(0, 24)}` : ""}</td>
      <td className="uppercase text-xs" style={{ color: "var(--muted)" }}>{chapter.lang}</td>
      <td className="text-xs" style={{ color: "var(--muted)" }}>{formatDate(chapter.readableAt)}</td>
      <td className="text-right pr-1"><ReadStateIcon read={read} /></td>
    </tr>
  );
}

export default memo(ChapterRow);
