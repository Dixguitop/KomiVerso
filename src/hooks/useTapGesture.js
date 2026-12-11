import { useRef, useMemo } from "react";

const MAX_TAP_DISTANCE_PX = 10;
const MAX_TAP_DURATION_MS = 500;
const INTERACTIVE = "button, a, input, select, textarea, label, [data-no-tap]";

export function useTapGesture(onTap) {
  const tapRef = useRef(onTap);
  tapRef.current = onTap;
  const state = useRef({ pointers: new Set(), startX: 0, startY: 0, startTime: 0, moved: false, multi: false, blocked: false });

  return useMemo(() => ({
    onPointerDown(e) {
      const s = state.current;
      if (s.pointers.size === 0) {
        s.startX = e.clientX;
        s.startY = e.clientY;
        s.startTime = performance.now();
        s.moved = false;
        s.multi = false;
        s.blocked = !!(e.target.closest && e.target.closest(INTERACTIVE));
      }
      s.pointers.add(e.pointerId);
      if (s.pointers.size > 1) s.multi = true;
    },
    onPointerMove(e) {
      const s = state.current;
      if (s.moved || !s.pointers.has(e.pointerId)) return;
      if (Math.hypot(e.clientX - s.startX, e.clientY - s.startY) > MAX_TAP_DISTANCE_PX) s.moved = true;
    },
    onPointerUp(e) {
      const s = state.current;
      if (!s.pointers.has(e.pointerId)) return;
      s.pointers.delete(e.pointerId);
      if (s.pointers.size > 0) return;
      const quick = performance.now() - s.startTime < MAX_TAP_DURATION_MS;
      if (!s.moved && !s.multi && !s.blocked && quick) tapRef.current(e);
    },
    onPointerCancel(e) {
      const s = state.current;
      s.pointers.delete(e.pointerId);
      s.moved = true;
    },
  }), []);
}
