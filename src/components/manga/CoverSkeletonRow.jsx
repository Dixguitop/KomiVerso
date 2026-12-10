const PLACEHOLDERS = [0, 1, 2, 3, 4];

export default function CoverSkeletonRow() {
  return (
    <div className="flex gap-3 px-4 overflow-hidden">
      {PLACEHOLDERS.map(i => (
        <div key={i} className="rounded-xl flex-shrink-0 animate-pulse" style={{ width: 132, aspectRatio: "2/3", background: "var(--surface2)" }} />
      ))}
    </div>
  );
}
