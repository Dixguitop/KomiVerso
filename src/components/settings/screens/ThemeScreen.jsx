import { useTheme } from "../../../contexts/ThemeContext.js";
import DrawerScreen from "../../navigation/DrawerScreen.jsx";
import PresetGrid from "../PresetGrid.jsx";

export default function ThemeScreen({ onBack, onClose }) {
  const { presetId, setPresetId } = useTheme();

  return (
    <DrawerScreen title="Temas" onBack={onBack} onClose={onClose}>
      <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>Elige la paleta de colores de toda la app.</p>
      <PresetGrid selectedId={presetId} onSelect={setPresetId} />
    </DrawerScreen>
  );
}
