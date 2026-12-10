import { useEffect } from "react";

const BASE_INTERVAL_MS = 110;

export function useAutoScroll(scrollRef, enabled, speed) {
  useEffect(() => {
    if (!enabled || !scrollRef.current) return;
    const timer = setInterval(() => {
      if (scrollRef.current) scrollRef.current.scrollTop += 1;
    }, BASE_INTERVAL_MS - speed);
    return () => clearInterval(timer);
  }, [scrollRef, enabled, speed]);
}
