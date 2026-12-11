import { useEffect } from "react";

function isTypingTarget(target) {
  if (!target || !target.tagName) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

export function useReaderKeyboard({ mode, direction, goPage, setFullscreen, setHideUI, setDark }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTypingTarget(e.target)) return;
      if (mode === "paged") {
        if (e.key === "ArrowRight") goPage(direction === "rtl" ? -1 : 1);
        if (e.key === "ArrowLeft") goPage(direction === "rtl" ? 1 : -1);
      }
      if (e.key === "f") setFullscreen(v => !v);
      if (e.key === "h") setHideUI(v => !v);
      if (e.key === "d") setDark(v => !v);
      if (e.key === "Escape") setFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, direction, goPage, setFullscreen, setHideUI, setDark]);
}
