import { useState } from "react";

export function useReaderSettings(prefs) {
  const [mode, setMode] = useState(prefs.mode);
  const [direction, setDirection] = useState(prefs.direction);
  const [fit, setFit] = useState(prefs.fit);
  const [zoom, setZoom] = useState(1);
  const [dark, setDark] = useState(prefs.dark);
  const [sepia, setSepia] = useState(prefs.sepia);
  const [hideUI, setHideUI] = useState(false);
  const [quality, setQuality] = useState(prefs.quality);
  const [fullscreen, setFullscreen] = useState(false);
  const [autoScroll, setAutoScroll] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(prefs.scrollSpeed);
  const [serif, setSerif] = useState(true);

  return {
    mode, setMode, direction, setDirection, fit, setFit, zoom, setZoom,
    dark, setDark, sepia, setSepia, hideUI, setHideUI, quality, setQuality,
    fullscreen, setFullscreen, autoScroll, setAutoScroll,
    scrollSpeed, setScrollSpeed, serif, setSerif,
  };
}
