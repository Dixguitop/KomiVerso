const PREFIX = "mangaverso:";
const OBSOLETE_KEYS = ["ad:debt", "ad:chapterOpens"];

try {
  for (const scope of ["local:", "shared:"]) {
    for (const key of OBSOLETE_KEYS) {
      localStorage.removeItem(`${PREFIX}${scope}${key}`);
    }
  }
} catch {}
