import { useTheme } from "../../../contexts/ThemeContext.js";
import DrawerScreen from "../../navigation/DrawerScreen.jsx";
import OptionButton from "../OptionButton.jsx";

const DENSITIES = [
  { id: "compact", label: "Compacta" },
  { id: "comfortable", label: "Cómoda" },
  { id: "spacious", label: "Amplia" },
];

export default function DensityScreen({ onBack, onClose }) {
  const { density, setDensity } = useTheme();
  const current = density || "comfortable";

  return (
    <DrawerScreen title="Densidad de la interfaz" onBack={onBack} onClose={onClose}>
      <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>Controla cuánto espacio hay entre elementos: más compacto cabe más en pantalla, más amplio es más fácil de tocar.</p>
      <div className="space-y-2">
        {DENSITIES.map(d => (
          <OptionButton key={d.id} selected={current === d.id} onClick={() => setDensity(d.id)}>{d.label}</OptionButton>
        ))}
      </div>
    </DrawerScreen>
  );
}
