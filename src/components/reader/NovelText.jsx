export default function NovelText({ paragraphs, fontPx, serif, narrow, color }) {
  return (
    <article className="mx-auto px-5 py-6" style={{ maxWidth: narrow ? "44rem" : "100%", color, fontSize: fontPx, lineHeight: 1.85, fontFamily: serif ? "Georgia, 'Times New Roman', serif" : "inherit", overflowWrap: "anywhere" }}>
      {paragraphs.map((p, i) => <p key={i} style={{ marginBottom: "1em" }}>{p}</p>)}
    </article>
  );
}
