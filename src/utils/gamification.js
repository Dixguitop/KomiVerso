import { LEVEL_THRESHOLDS, RANKS, TITLE_DEFS } from "../constants/gamification.js";

export function levelFromXp(xp) {
  let lv = 1;
  for (let i = 1; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i]) lv = i + 1;
    else break;
  }
  return Math.min(50, lv);
}

export function xpProgress(xp) {
  const level = levelFromXp(xp);
  const cur = LEVEL_THRESHOLDS[level - 1] || 0;
  const next = LEVEL_THRESHOLDS[level] || (cur + 100);
  return { level, cur, next, into: xp - cur, need: next - cur, pct: Math.min(100, Math.round(((xp - cur) / (next - cur || 1)) * 100)) };
}

export function rankForLevel(level) {
  let r = RANKS[0];
  for (const x of RANKS) if (level >= x.minLevel) r = x;
  return r;
}

export function titlesUnlocked(xp, chaptersRead) {
  const level = levelFromXp(xp);
  return TITLE_DEFS.filter(t => {
    if (t.minChapters != null && chaptersRead >= t.minChapters) return true;
    if (t.minLevel != null && level >= t.minLevel) return true;
    return false;
  }).map(t => t.label);
}
