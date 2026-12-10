import { useRef, useState } from "react";
import { Image as ImageIcon, Trash2 } from "lucide-react";
import { useTheme } from "../../../contexts/ThemeContext.js";
import { scaleToJpeg } from "../../../utils/image.js";
import DrawerScreen from "../../navigation/DrawerScreen.jsx";
import Btn from "../../common/Btn.jsx";

const WALLPAPER_MAX_SIDE = 1280;
const WALLPAPER_QUALITY = 0.75;

export default function WallpaperScreen({ onBack, onClose }) {
  const { wallpaperUrl, setWallpaperUrl, wallpaperOpacity, setWallpaperOpacity } = useTheme();
  const inputRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const pickWallpaper = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setLoading(true);
    try {
      setWallpaperUrl(await scaleToJpeg(file, WALLPAPER_MAX_SIDE, WALLPAPER_QUALITY));
    } catch (err) {
      console.warn("No se pudo cargar el fondo de pantalla:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DrawerScreen title="Fondo de pantalla" onBack={onBack} onClose={onClose}>
      <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>Una imagen de fondo detrás de la interfaz, con opacidad ajustable para que no estorbe la lectura.</p>
      <input ref={inputRef} type="file" accept="image/*" onChange={pickWallpaper} className="hidden" />
      {wallpaperUrl && (
        <div className="rounded-xl overflow-hidden mb-3" style={{ border: "1px solid var(--border)", aspectRatio: "16/9" }}>
          <img src={wallpaperUrl} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="flex gap-2 mb-4">
        <Btn onClick={() => inputRef.current?.click()} disabled={loading} className="flex-1">
          <ImageIcon size={15} /> {loading ? "Cargando…" : wallpaperUrl ? "Cambiar imagen" : "Elegir de la galería"}
        </Btn>
        {wallpaperUrl && (
          <Btn variant="surface" onClick={() => setWallpaperUrl(null)}><Trash2 size={15} /></Btn>
        )}
      </div>
      {wallpaperUrl && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs" style={{ color: "var(--muted)" }}>Opacidad del fondo</span>
            <span className="text-xs" style={{ color: "var(--muted)" }}>{Math.round(wallpaperOpacity * 100)}%</span>
          </div>
          <input type="range" min="5" max="50" value={Math.round(wallpaperOpacity * 100)} onChange={e => setWallpaperOpacity(+e.target.value / 100)} className="w-full" />
        </div>
      )}
    </DrawerScreen>
  );
}
