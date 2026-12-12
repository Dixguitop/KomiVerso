import { useMemo } from "react";
import { useT } from "../../hooks/useT.js";
import ChapterRow from "./ChapterRow.jsx";

export default function ChapterTable({ chapters, readChapters, selected, selectMode, handlers }) {
  const t = useT();
  const readIds = useMemo(() => new Set(readChapters), [readChapters]);
  const selectedIds = useMemo(() => new Set(selected), [selected]);

  return (
    <table className="w-full text-sm">
      <thead>
        <tr style={{ color: "var(--muted)" }} className="text-xs text-left">
          {selectMode && <th className="w-9"></th>}
          <th className="py-2 font-medium">{t("chapter")}</th>
          <th className="font-medium">{t("language")}</th>
          <th className="font-medium">{t("date")}</th>
          <th className="font-medium text-right">{t("status")}</th>
        </tr>
      </thead>
      <tbody>
        {chapters.map(c => (
          <ChapterRow
            key={c.id}
            chapter={c}
            read={readIds.has(c.id)}
            marked={selectedIds.has(c.id)}
            selectMode={selectMode}
            onPressStart={handlers.startPress}
            onPressEnd={handlers.clearPress}
            onPressMove={handlers.movePress}
            onRowClick={handlers.rowClick}
            onContextMenu={handlers.contextMenu}
          />
        ))}
      </tbody>
    </table>
  );
}
