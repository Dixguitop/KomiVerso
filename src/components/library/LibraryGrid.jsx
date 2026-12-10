import MangaCover from "../manga/MangaCover.jsx";

const GRID_COLUMNS = { sm: "grid-cols-4", md: "grid-cols-3", lg: "grid-cols-2" };

export default function LibraryGrid({ items, coverSize, onOpenManga }) {
  const columns = GRID_COLUMNS[coverSize] || GRID_COLUMNS.md;

  return (
    <div className={`px-4 grid ${columns} gap-x-3 gap-y-4`}>
      {items.length === 0 ? <p className="text-sm col-span-full" style={{ color: "var(--muted)" }}>Lista vacía.</p> : items.map(m => <MangaCover key={m.id} manga={m} onOpen={onOpenManga} />)}
    </div>
  );
}
