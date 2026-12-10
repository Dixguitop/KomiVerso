import { LayoutGrid, List as ListIcon } from "lucide-react";
import { useTheme } from "../../../contexts/ThemeContext.js";
import DrawerScreen from "../../navigation/DrawerScreen.jsx";
import OptionButton from "../OptionButton.jsx";

const LAYOUTS = [
  { id: "grid", label: "Cuadrícula", icon: <LayoutGrid size={16} /> },
  { id: "list", label: "Lista", icon: <ListIcon size={16} /> },
];

const COVER_SIZES = [
  { id: "sm", label: "Pequeño" },
  { id: "md", label: "Mediano" },
  { id: "lg", label: "Grande" },
];

export default function LibraryViewScreen({ onBack, onClose }) {
  const { libraryView, setLibraryView, coverSize, setCoverSize } = useTheme();
  const currentView = libraryView || "grid";
  const currentSize = coverSize || "md";

  return (
    <DrawerScreen title="Biblioteca: vista" onBack={onBack} onClose={onClose}>
      <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>Cómo se muestran las portadas en tu biblioteca.</p>
      <p className="text-xs font-semibold mb-2">Disposición</p>
      <div className="space-y-2 mb-4">
        {LAYOUTS.map(d => (
          <OptionButton key={d.id} selected={currentView === d.id} onClick={() => setLibraryView(d.id)}>{d.icon} {d.label}</OptionButton>
        ))}
      </div>
      <p className="text-xs font-semibold mb-2">Tamaño de portadas</p>
      <div className="space-y-2">
        {COVER_SIZES.map(d => (
          <OptionButton key={d.id} selected={currentSize === d.id} onClick={() => setCoverSize(d.id)}>{d.label}</OptionButton>
        ))}
      </div>
    </DrawerScreen>
  );
}
