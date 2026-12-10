import { useEffect } from "react";

const loadedFonts = new Set();

export function useGoogleFont(font) {
  useEffect(() => {
    if (loadedFonts.has(font.id)) return;
    loadedFonts.add(font.id);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `https://fonts.googleapis.com/css2?family=${font.url}&display=swap`;
    document.head.appendChild(link);
  }, [font]);
}
