import ProxyImg from "../common/ProxyImg.jsx";

const COVER_CLASSES = { sm: "w-10 h-14", md: "w-12 h-16", lg: "w-16 h-22" };

export default function LibraryList({ items, coverSize, onOpenManga }) {
  const coverClass = COVER_CLASSES[coverSize] || COVER_CLASSES.md;

  return (
    <div className="px-4 space-y-2">
      {items.length === 0 ? <p className="text-sm" style={{ color: "var(--muted)" }}>Lista vacía.</p> : items.map(m => (
        <div key={m.id} onClick={() => onOpenManga(m.id)} className="flex gap-3 items-center p-2 rounded-xl cursor-pointer" style={{ background: "var(--surface)" }}>
          <ProxyImg src={m.cover} className={`${coverClass} rounded-lg object-cover flex-shrink-0`} />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{m.title}</p>
            {m.capituloActual != null && <p className="text-xs" style={{ color: "var(--muted)" }}>Cap. {m.capituloActual}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}
