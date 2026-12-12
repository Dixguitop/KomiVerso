import { useState, useEffect, useMemo, useCallback } from "react";
import { ThemeContext } from "./ThemeContext.js";
import { LangContext } from "./LangContext.js";
import { FONTS, PRESETS } from "../constants/themes.js";
import { DEFAULT_TAB_ORDER } from "../constants/navigation.js";
import { DEFAULT_READER_PREFS, DEFAULT_NOTIF_PREFS, DENSITY_SCALE } from "../constants/preferences.js";
import { readStorage, writeStorage } from "../services/storageService.js";
import { useGoogleFont } from "../hooks/useGoogleFont.js";

function parseHex(hex) {
  const m = String(hex || "").trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  let h = m[1];
  if (h.length === 3) h = h.split("").map(c => c + c).join("");
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

// Variables derivadas del acento: fondo/borde translúcidos y color de texto legible encima.
function accentVars(accent) {
  const rgb = parseHex(accent);
  if (!rgb) {
    return {
      "--accent-bg": `color-mix(in srgb, ${accent} 14%, transparent)`,
      "--accent-border": `color-mix(in srgb, ${accent} 38%, transparent)`,
      "--on-accent": "#fff",
    };
  }
  const [r, g, b] = rgb;
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return {
    "--accent-bg": `rgba(${r}, ${g}, ${b}, 0.14)`,
    "--accent-border": `rgba(${r}, ${g}, ${b}, 0.38)`,
    "--on-accent": lum > 0.62 ? "#111" : "#fff",
  };
}

export default function ThemeProvider({ children }) {
  const [presetId, setPresetId] = useState("tinta");
  const [fontId, setFontId] = useState("inter");
  const [lang, setLang] = useState("es");
  const [readerPrefs, setReaderPrefsState] = useState(DEFAULT_READER_PREFS);
  const [notifPrefs, setNotifPrefsState] = useState(DEFAULT_NOTIF_PREFS);
  const [wallpaperUrl, setWallpaperUrl] = useState(null);
  const [wallpaperOpacity, setWallpaperOpacity] = useState(0.16);
  const [customAccent, setCustomAccent] = useState(null);
  const [density, setDensity] = useState("comfortable");
  const [amoled, setAmoled] = useState(false);
  const [libraryView, setLibraryView] = useState("grid");
  const [coverSize, setCoverSize] = useState("md");
  const [tabOrder, setTabOrder] = useState(DEFAULT_TAB_ORDER);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const prefs = await readStorage("prefs");
      if (prefs) {
        setPresetId(prefs.presetId || "tinta");
        setFontId(prefs.fontId || "inter");
        setLang(prefs.lang || "es");
        if (prefs.reader) setReaderPrefsState({ ...DEFAULT_READER_PREFS, ...prefs.reader });
        if (prefs.notifications) setNotifPrefsState({ ...DEFAULT_NOTIF_PREFS, ...prefs.notifications });
        if (prefs.wallpaperUrl) setWallpaperUrl(prefs.wallpaperUrl);
        if (prefs.wallpaperOpacity !== undefined) setWallpaperOpacity(prefs.wallpaperOpacity);
        if (prefs.customAccent) setCustomAccent(prefs.customAccent);
        if (prefs.density) setDensity(prefs.density);
        if (prefs.amoled != null) setAmoled(!!prefs.amoled);
        if (prefs.libraryView) setLibraryView(prefs.libraryView);
        if (prefs.coverSize) setCoverSize(prefs.coverSize);
        if (Array.isArray(prefs.tabOrder) && prefs.tabOrder.length) setTabOrder(prefs.tabOrder);
      }
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (loaded) {
      writeStorage("prefs", { presetId, fontId, lang, reader: readerPrefs, notifications: notifPrefs, wallpaperUrl, wallpaperOpacity, customAccent, density, amoled, libraryView, coverSize, tabOrder });
    }
  }, [presetId, fontId, lang, readerPrefs, notifPrefs, wallpaperUrl, wallpaperOpacity, customAccent, density, amoled, libraryView, coverSize, tabOrder, loaded]);

  const setReaderPrefs = useCallback((patch) => setReaderPrefsState(prev => ({ ...prev, ...patch })), []);
  const setNotifPrefs = useCallback((patch) => setNotifPrefsState(prev => ({ ...prev, ...patch })), []);

  const preset = PRESETS.find(p => p.id === presetId) || PRESETS[0];
  const font = FONTS.find(f => f.id === fontId) || FONTS[0];

  useGoogleFont(font);

  const darkOverride = amoled && preset.mode === "dark";
  const vars = useMemo(() => ({
    "--bg": darkOverride ? "#000000" : preset.bg,
    "--surface": darkOverride ? "#050505" : preset.surface,
    "--surface2": darkOverride ? "#0d0d0d" : preset.surface2,
    "--accent": customAccent || preset.accent,
    ...accentVars(customAccent || preset.accent),
    "--text": preset.text,
    "--muted": preset.muted,
    "--border": preset.border,
    "--font-body": font.family,
    "--density-scale": DENSITY_SCALE[density] || 1,
  }), [darkOverride, preset, customAccent, font, density]);

  const theme = useMemo(() => ({
    preset, presetId, setPresetId, fontId, setFontId, vars,
    readerPrefs, setReaderPrefs, notifPrefs, setNotifPrefs,
    wallpaperUrl, setWallpaperUrl, wallpaperOpacity, setWallpaperOpacity,
    customAccent, setCustomAccent, density, setDensity,
    amoled, setAmoled, libraryView, setLibraryView, coverSize, setCoverSize,
    tabOrder, setTabOrder,
  }), [preset, presetId, fontId, vars, readerPrefs, setReaderPrefs, notifPrefs, setNotifPrefs, wallpaperUrl, wallpaperOpacity, customAccent, density, amoled, libraryView, coverSize, tabOrder]);

  const language = useMemo(() => ({ lang, setLang }), [lang]);

  return (
    <ThemeContext.Provider value={theme}>
      <LangContext.Provider value={language}>
        {children}
      </LangContext.Provider>
    </ThemeContext.Provider>
  );
}
