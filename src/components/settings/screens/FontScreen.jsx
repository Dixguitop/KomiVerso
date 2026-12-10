import { CheckCircle } from "lucide-react";
import { FONTS } from "../../../constants/themes.js";
import { useTheme } from "../../../contexts/ThemeContext.js";
import DrawerScreen from "../../navigation/DrawerScreen.jsx";

export default function FontScreen({ onBack, onClose }) {
  const { fontId, setFontId } = useTheme();

  return (
    <DrawerScreen title="Fuentes" onBack={onBack} onClose={onClose}>
      <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>Tipografía usada en menús, títulos y textos de la app.</p>
      <div className="space-y-1.5">
        {FONTS.map(f => (
          <button key={f.id} onClick={() => setFontId(f.id)} className="w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between" style={{ background: fontId === f.id ? "var(--surface2)" : "var(--surface)", border: "1px solid var(--border)", fontFamily: f.family }}>
            <span className="text-sm">{f.label} — Aa Bb Cc</span>
            {fontId === f.id && <CheckCircle size={15} style={{ color: "var(--accent)" }} />}
          </button>
        ))}
      </div>
    </DrawerScreen>
  );
}
