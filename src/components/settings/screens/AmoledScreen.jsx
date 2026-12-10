import { useTheme } from "../../../contexts/ThemeContext.js";
import DrawerScreen from "../../navigation/DrawerScreen.jsx";
import PreferenceRow from "../PreferenceRow.jsx";
import Toggle from "../Toggle.jsx";

export default function AmoledScreen({ onBack, onClose }) {
  const { amoled, setAmoled, preset } = useTheme();

  return (
    <DrawerScreen title="Modo AMOLED" onBack={onBack} onClose={onClose}>
      <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>Fondo negro puro en temas oscuros. Ideal para OLED y ahorro de batería.</p>
      <PreferenceRow label="Activar modo AMOLED">
        <Toggle on={!!amoled} onChange={setAmoled} />
      </PreferenceRow>
      {preset.mode === "light" && (
        <p className="text-[11px] mt-2" style={{ color: "var(--muted)" }}>Solo aplica cuando el tema actual es oscuro.</p>
      )}
    </DrawerScreen>
  );
}
