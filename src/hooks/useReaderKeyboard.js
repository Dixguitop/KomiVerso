import { useEffect } from "react";

export function useReaderKeyboard({ mode, direction, goPage, setFullscreen, setHideUI, setDark }) {
  useEffect(() => {
    const onKey = (e) => {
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
