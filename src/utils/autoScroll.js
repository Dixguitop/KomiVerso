export const SPEED_MIN = 1;
export const SPEED_MAX = 100;

const PX_PER_SEC_MIN = 6;
const PX_PER_SEC_MAX = 3600;

export function clampSpeed(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return SPEED_MIN;
  return Math.min(SPEED_MAX, Math.max(SPEED_MIN, Math.round(n)));
}

export function speedToPxPerSec(value) {
  const t = (clampSpeed(value) - SPEED_MIN) / (SPEED_MAX - SPEED_MIN);
  return PX_PER_SEC_MIN * Math.pow(PX_PER_SEC_MAX / PX_PER_SEC_MIN, t);
}
