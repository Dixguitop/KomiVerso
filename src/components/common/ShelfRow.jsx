export default function ShelfRow({ title, icon, children, onSeeAll, seeAllLabel = "Ver todo" }) {
  return (
    <section className="mb-7">
      <div className="flex items-center justify-between mb-3 px-4">
        <h2 className="font-bold text-base flex items-center gap-1.5">{icon}{title}</h2>
        {onSeeAll && <button onClick={onSeeAll} className="text-xs font-medium" style={{ color: "var(--accent)" }}>{seeAllLabel}</button>}
      </div>
      <div className="flex gap-3 overflow-x-auto px-4 pb-1" style={{ scrollbarWidth: "none" }}>{children}</div>
    </section>
  );
}
