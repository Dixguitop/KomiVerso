import { BookOpen } from "lucide-react";
import { useTheme } from "../../../contexts/ThemeContext.js";
import { useT } from "../../../hooks/useT.js";
import { speedToPxPerSec, clampSpeed, SPEED_MIN, SPEED_MAX } from "../../../utils/autoScroll.js";
import DrawerScreen from "../../navigation/DrawerScreen.jsx";
import PreferenceRow from "../PreferenceRow.jsx";
import Chip from "../Chip.jsx";
import Toggle from "../Toggle.jsx";

export default function ReaderPrefsScreen({ onBack, onClose }) {
  const t = useT();
  const { readerPrefs: prefs, setReaderPrefs } = useTheme();

  return (
    <DrawerScreen title={t("reader")} icon={BookOpen} onBack={onBack} onClose={onClose}>
      <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>Preferencias por defecto al abrir un capítulo.</p>
      <PreferenceRow label={t("vertical") + " / " + t("paged")}>
        <Chip active={prefs.mode === "vertical"} onClick={() => setReaderPrefs({ mode: "vertical" })}>{t("vertical")}</Chip>
        <Chip active={prefs.mode === "paged"} onClick={() => setReaderPrefs({ mode: "paged" })}>{t("paged")}</Chip>
      </PreferenceRow>
      <PreferenceRow label="RTL / LTR">
        <Chip active={prefs.direction === "ltr"} onClick={() => setReaderPrefs({ direction: "ltr" })}>LTR</Chip>
        <Chip active={prefs.direction === "rtl"} onClick={() => setReaderPrefs({ direction: "rtl" })}>RTL</Chip>
      </PreferenceRow>
      <PreferenceRow label={t("width") + " / " + t("height")}>
        <Chip active={prefs.fit === "width"} onClick={() => setReaderPrefs({ fit: "width" })}>{t("width")}</Chip>
        <Chip active={prefs.fit === "height"} onClick={() => setReaderPrefs({ fit: "height" })}>{t("height")}</Chip>
      </PreferenceRow>
      <PreferenceRow label={t("highQual") + " / " + t("saver")}>
        <Chip active={prefs.quality === "full"} onClick={() => setReaderPrefs({ quality: "full" })}>{t("highQual")}</Chip>
        <Chip active={prefs.quality === "saver"} onClick={() => setReaderPrefs({ quality: "saver" })}>{t("saver")}</Chip>
      </PreferenceRow>
      <PreferenceRow label={t("dark")}>
        <Toggle on={prefs.dark} onChange={(v) => setReaderPrefs({ dark: v, sepia: v ? false : prefs.sepia })} />
      </PreferenceRow>
      <PreferenceRow label={t("sepia")}>
        <Toggle on={prefs.sepia} onChange={(v) => setReaderPrefs({ sepia: v, dark: v ? false : prefs.dark })} />
      </PreferenceRow>
      <div className="px-4 py-3.5 rounded-xl mb-2" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">{t("speed")} (auto-scroll)</span>
          <span className="text-xs" style={{ color: "var(--muted)" }}>{clampSpeed(prefs.scrollSpeed)} · {Math.round(speedToPxPerSec(prefs.scrollSpeed))} px/s</span>
        </div>
        <input
          type="range" min={SPEED_MIN} max={SPEED_MAX}
          value={clampSpeed(prefs.scrollSpeed)}
          onChange={e => setReaderPrefs({ scrollSpeed: +e.target.value })}
          className="w-full"
        />
      </div>
    </DrawerScreen>
  );
}
