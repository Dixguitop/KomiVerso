import ProxyImg from "../common/ProxyImg.jsx";

export default function MangaHero({ manga }) {
  return (
    <div className="relative overflow-hidden" style={{ background: "var(--surface2)" }}>
      {manga.cover && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <ProxyImg
            src={manga.coverLarge || manga.cover}
            className="w-full h-full"
            style={{ objectFit: "cover", filter: "blur(18px) brightness(0.4)", transform: "scale(1.12)" }}
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.15), var(--bg))" }} />
        </div>
      )}
      <div className="relative px-4 pt-5 pb-4 flex gap-4 items-end">
        <div
          className="w-28 sm:w-32 flex-shrink-0 rounded-xl overflow-hidden shadow-lg"
          style={{ aspectRatio: "2/3", background: "var(--surface)", border: "2px solid var(--border)" }}
        >
          {manga.cover ? (
            <ProxyImg
              src={manga.coverLarge || manga.cover}
              className="w-full h-full"
              style={{ objectFit: "contain", objectPosition: "center" }}
            />
          ) : null}
        </div>
        <div className="flex-1 min-w-0 pb-1">
          <h1 className="font-bold text-lg leading-tight">{manga.title}</h1>
          <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
            {manga.author}{manga.artist !== manga.author ? ` · ${manga.artist}` : ""}
          </p>
        </div>
      </div>
    </div>
  );
}
