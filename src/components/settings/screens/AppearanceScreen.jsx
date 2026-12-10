import { Type, Image as ImageIcon, Sliders, Layout, Moon, LayoutGrid, Wand2, Palette } from "lucide-react";
import { PRESETS, FONTS } from "../../../constants/themes.js";
import { useTheme } from "../../../contexts/ThemeContext.js";
import { useT } from "../../../hooks/useT.js";
import DrawerScreen from "../../navigation/DrawerScreen.jsx";
import SettingCard from "../SettingCard.jsx";

export default function AppearanceScreen({ onBack, onClose, setView }) {
  const t = useT();
  const theme = useTheme();
  const currentPreset = PRESETS.find(p => p.id === theme.presetId);
  const currentFont = FONTS.find(f => f.id === theme.fontId);

  return (
    <DrawerScreen title={t("appearance")} icon={Palette} onBack={onBack} onClose={onClose}>
      <SettingCard
        label="Temas"
        description="Colores de la app: fondo, acento y superficies"
        value={currentPreset?.label}
        onClick={() => setView("theme")}
        preview={currentPreset && (
          <div className="w-full h-full grid grid-cols-2" style={{ background: currentPreset.bg }}>
            <span style={{ background: currentPreset.accent }} />
            <span style={{ background: currentPreset.surface2 }} />
          </div>
        )}
      />
      <SettingCard
        icon={<Type size={18} />}
        label="Fuentes"
        description="Tipografía usada en toda la interfaz"
        value={currentFont?.label}
        onClick={() => setView("font")}
      />
      <SettingCard
        icon={<ImageIcon size={18} />}
        label="Fondo de pantalla"
        description="Imagen de fondo con opacidad ajustable"
        value={theme.wallpaperUrl ? "Activo" : "Ninguno"}
        onClick={() => setView("wallpaper")}
        preview={theme.wallpaperUrl && <img src={theme.wallpaperUrl} className="w-full h-full object-cover" />}
      />
      <SettingCard
        icon={<Sliders size={18} />}
        label="Color de acento"
        description="Elige un color propio para botones y enlaces"
        onClick={() => setView("accent")}
      />
      <SettingCard
        icon={<Layout size={18} />}
        label="Densidad de la interfaz"
        description="Espaciado compacto, cómodo o amplio"
        onClick={() => setView("density")}
      />
      <SettingCard
        icon={<Moon size={18} />}
        label="Modo AMOLED"
        description="Negro puro para pantallas OLED, ahorra batería"
        value={theme.amoled ? "Activado" : "Desactivado"}
        onClick={() => setView("amoled")}
      />
      <SettingCard
        icon={<LayoutGrid size={18} />}
        label="Biblioteca: vista"
        description="Cuadrícula o lista, tamaño de las portadas"
        value={theme.libraryView === "list" ? "Lista" : "Cuadrícula"}
        onClick={() => setView("libraryView")}
      />
      <SettingCard
        icon={<Wand2 size={18} />}
        label="Iconos y orden de la barra inferior"
        description="Reordena o cambia qué pestañas se muestran"
        onClick={() => setView("tabOrder")}
      />
    </DrawerScreen>
  );
}
