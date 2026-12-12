// Inyección de metadatos SEO / Open Graph en el index.html de la SPA.
const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clip = (v, n) => { const s = String(v ?? "").replace(/\s+/g, " ").trim(); return s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s; };

export function buildMeta({ manga, siteUrl, apiOrigin, chapter }) {
  const slug = manga.slug;
  const url = `${siteUrl}/${slug}${chapter ? `/capitulo-${encodeURIComponent(chapter)}` : ""}`;
  const canonical = `${siteUrl}/${slug}`;
  const name = manga.title || "Obra";
  const title = chapter ? `${name} – Capítulo ${chapter} | KōmiVerso` : `${name} – Leer online | KōmiVerso`;
  const genres = Array.isArray(manga.tags) ? manga.tags.slice(0, 6).join(", ") : "";
  const description = clip(
    manga.synopsis || `Lee ${name} en KōmiVerso${genres ? `: ${genres}` : ""}.`, 160
  );
  const cover = manga.coverLarge || manga.cover;
  const image = cover ? (/^https?:/i.test(cover) ? cover : `${apiOrigin}${cover}`) : "";
  const ld = {
    "@context": "https://schema.org",
    "@type": "ComicSeries",
    name,
    url: canonical,
    description,
    ...(image ? { image } : {}),
    ...(genres ? { genre: manga.tags.slice(0, 6) } : {}),
    ...(manga.author && manga.author !== "Desconocido" ? { author: { "@type": "Person", name: manga.author } } : {}),
    inLanguage: "es",
  };
  const tags = [
    `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:type" content="book" />`,
    `<meta property="og:site_name" content="KōmiVerso" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    image && `<meta property="og:image" content="${esc(image)}" />`,
    `<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    image && `<meta name="twitter:image" content="${esc(image)}" />`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>`,
  ].filter(Boolean).join("\n    ");
  return { title, description, tags };
}

export function injectMeta(html, meta) {
  let out = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(meta.title)}</title>`);
  out = out.replace(/<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${esc(meta.description)}" />`);
  return out.replace(/<\/head>/i, `    ${meta.tags}\n  </head>`);
}

export function noindex(html) {
  return html.replace(/<\/head>/i, `    <meta name="robots" content="noindex" />\n  </head>`);
}
