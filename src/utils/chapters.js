const LANG_PRIORITY = { es: 0, "es-la": 1, en: 2 };
const KNOWN_LANGS = ["es", "es-la", "en"];

export function countChaptersByLang(chapters) {
  const counts = { all: chapters.length, es: 0, "es-la": 0, en: 0, other: 0 };
  chapters.forEach(ch => {
    if (ch.lang === "es") counts.es++;
    else if (ch.lang === "es-la") counts["es-la"]++;
    else if (ch.lang === "en") counts.en++;
    else counts.other++;
  });
  return counts;
}

export function filterChaptersByLang(chapters, lang) {
  if (lang === "all") {
    const byNumber = new Map();
    chapters.forEach(ch => {
      const key = String(ch.chapter ?? "") + "|" + (ch.title || "");
      const prev = byNumber.get(key);
      const priority = LANG_PRIORITY[ch.lang] ?? 9;
      if (!prev || priority < (LANG_PRIORITY[prev.lang] ?? 9)) byNumber.set(key, ch);
    });
    return Array.from(byNumber.values());
  }
  if (lang === "other") return chapters.filter(c => !KNOWN_LANGS.includes(c.lang));
  return chapters.filter(c => c.lang === lang);
}

export function sortChapters(chapters, order) {
  return [...chapters].sort((a, b) => {
    const na = parseFloat(a.chapter) || 0;
    const nb = parseFloat(b.chapter) || 0;
    return order === "desc" ? nb - na : na - nb;
  });
}
