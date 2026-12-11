import { useEffect, useRef } from "react";
import { speedToPxPerSec } from "../utils/autoScroll.js";

const MAX_FRAME_SECONDS = 0.1;
const USER_HOLD_MS = 700;
const TOUCH_RELEASE_HOLD_MS = 250;
const EXTERNAL_SCROLL_TOLERANCE_PX = 1.5;

export function useAutoScroll(scrollRef, enabled, speed, onEnd) {
  const speedRef = useRef(speed);
  const onEndRef = useRef(onEnd);
  speedRef.current = speed;
  onEndRef.current = onEnd;

  useEffect(() => {
    const el = scrollRef.current;
    if (!enabled || !el) return undefined;

    let raf = 0;
    let lastTime = 0;
    let position = el.scrollTop;
    let applied = el.scrollTop;
    let touching = false;
    let holdUntil = 0;

    const hold = (ms) => { holdUntil = performance.now() + ms; };
    const onTouchStart = () => { touching = true; };
    const onTouchEnd = () => { touching = false; hold(TOUCH_RELEASE_HOLD_MS); };
    const onWheel = () => hold(USER_HOLD_MS);
    const onKey = (e) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) hold(USER_HOLD_MS);
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = lastTime ? Math.min((now - lastTime) / 1000, MAX_FRAME_SECONDS) : 0;
      lastTime = now;

      if (touching || now < holdUntil || document.hidden) {
        position = el.scrollTop;
        applied = el.scrollTop;
        return;
      }

      if (Math.abs(el.scrollTop - applied) > EXTERNAL_SCROLL_TOLERANCE_PX) position = el.scrollTop;

      const max = el.scrollHeight - el.clientHeight;
      if (max <= 0) return;

      position = Math.min(position + speedToPxPerSec(speedRef.current) * dt, max);
      el.scrollTop = position;
      applied = el.scrollTop;

      if (position >= max - 0.5) {
        cancelAnimationFrame(raf);
        if (onEndRef.current) onEndRef.current();
      }
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [scrollRef, enabled]);
}
