import { useState, useEffect, useMemo, useRef, useCallback } from "react";

const FULLSCREEN_EXIT_DELAY_MS = 300;

let pendingFullscreenExit = 0;

function fullscreenElement() {
  return document.fullscreenElement || document.webkitFullscreenElement || null;
}

export function fullscreenSupported() {
  if (typeof document === "undefined") return false;
  return !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
}

function requestFullscreen() {
  const el = document.documentElement;
  const fn = el.requestFullscreen || el.webkitRequestFullscreen;
  if (!fn) return;
  try {
    const result = fn.call(el);
    if (result && result.catch) result.catch(() => {});
  } catch {
    return;
  }
}

function exitFullscreen() {
  const fn = document.exitFullscreen || document.webkitExitFullscreen;
  if (!fn || !fullscreenElement()) return;
  try {
    const result = fn.call(document);
    if (result && result.catch) result.catch(() => {});
  } catch {
    return;
  }
}

export function useReaderSettings(prefs, setReaderPrefs) {
  const [mode, setModeState] = useState(prefs.mode);
  const [direction, setDirectionState] = useState(prefs.direction);
  const [fit, setFitState] = useState(prefs.fit);
  const [zoom, setZoom] = useState(1);
  const [dark, setDarkState] = useState(prefs.dark);
  const [sepia, setSepiaState] = useState(prefs.sepia);
  const [hideUI, setHideUI] = useState(false);
  const [quality, setQualityState] = useState(prefs.quality);
  const [fullscreen, setFullscreenState] = useState(() => (typeof document !== "undefined" ? !!fullscreenElement() : false));
  const [autoScroll, setAutoScroll] = useState(false);
  const [scrollSpeed, setScrollSpeedState] = useState(prefs.scrollSpeed);
  const [serif, setSerif] = useState(true);

  const values = useRef({});
  values.current = { mode, direction, fit, quality, dark, sepia, scrollSpeed };

  const persisted = useMemo(() => {
    const build = (key, setState) => (v) => {
      const next = typeof v === "function" ? v(values.current[key]) : v;
      values.current = { ...values.current, [key]: next };
      setState(next);
      if (setReaderPrefs) setReaderPrefs({ [key]: next });
    };
    return {
      setMode: build("mode", setModeState),
      setDirection: build("direction", setDirectionState),
      setFit: build("fit", setFitState),
      setQuality: build("quality", setQualityState),
      setDark: build("dark", setDarkState),
      setSepia: build("sepia", setSepiaState),
      setScrollSpeed: build("scrollSpeed", setScrollSpeedState),
      setTheme: (theme) => {
        const patch = { dark: theme === "dark", sepia: theme === "sepia" };
        values.current = { ...values.current, ...patch };
        setDarkState(patch.dark);
        setSepiaState(patch.sepia);
        if (setReaderPrefs) setReaderPrefs(patch);
      },
    };
  }, [setReaderPrefs]);

  useEffect(() => {
    clearTimeout(pendingFullscreenExit);
    const sync = () => setFullscreenState(!!fullscreenElement());
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("webkitfullscreenchange", sync);
    sync();
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      document.removeEventListener("webkitfullscreenchange", sync);
      pendingFullscreenExit = setTimeout(exitFullscreen, FULLSCREEN_EXIT_DELAY_MS);
    };
  }, []);

  const setFullscreen = useCallback((v) => {
    const current = !!fullscreenElement();
    const target = typeof v === "function" ? v(current) : v;
    if (target && !current) requestFullscreen();
    else if (!target && current) exitFullscreen();
  }, []);

  return {
    mode, direction, fit, zoom, setZoom, dark, sepia, hideUI, setHideUI, quality,
    fullscreen, setFullscreen, autoScroll, setAutoScroll, scrollSpeed, serif, setSerif,
    fullscreenSupported: fullscreenSupported(),
    ...persisted,
  };
}

