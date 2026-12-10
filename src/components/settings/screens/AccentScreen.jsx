import { useTheme } from "../../../contexts/ThemeContext.js";
import DrawerScreen from "../../navigation/DrawerScreen.jsx";
import Btn from "../../common/Btn.jsx";

export default function AccentScreen({ onBack, onClose }) {
  const { customAccent, setCustomAccent, preset } = useTheme();

  return (
    <DrawerScreen title="Color de acento" onBack={onBack} onClose={onClose}>
      <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>Sustituye el color de acento del tema elegido por uno propio, para botones, enlaces y resaltados.</p>
      <div className="flex items-center gap-3 mb-4">
        <input
          type="color"
          value={customAccent || preset.accent}
          onChange={e => setCustomAccent(e.target.value)}
          className="w-14 h-14 rounded-xl border-0 p-0 overflow-hidden"
          style={{ background: "transparent" }}
        />
        <div className="text-sm">
          <p className="font-medium">Elige un color</p>
          <p className="text-[11px]" style={{ color: "var(--muted)" }}>Se aplica encima del tema actual</p>
        </div>
      </div>
      {customAccent && (
        <Btn variant="outline" className="w-full" onClick={() => setCustomAccent(null)}>Restablecer color del tema</Btn>
      )}
    </DrawerScreen>
  );
}
