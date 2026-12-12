import { useT } from "../../hooks/useT.js";
import LyriaArt from "./LyriaArt.jsx";

/**
 * Carga con Lyria.
 *  - variant="screen": pantalla inicial a pantalla completa (con marca).
 *  - variant="page":   carga de una página o sección.
 *  - variant="inline": carga compacta dentro de un bloque (listas, comentarios…).
 * `scene="reading"` para preparar capítulos. `color`/`mutedColor` para fondos propios (lector).
 */
export default function LyriaLoader({ variant = "page", scene = "loading", label, color, mutedColor, fill = false }) {
  const t = useT();
  const text = label ?? (variant === "screen" ? t("lyLoadingApp") : t("lyLoading"));
  const size = variant === "screen" ? "lg" : variant === "page" ? "md" : "sm";

  const body = (
    <div className="kv-ly-load" role="status" aria-live="polite">
      <LyriaArt scene={scene} size={size} eager={variant === "screen"} />
      {variant === "screen" && (
        <span className="font-black text-xl tracking-tight mt-3" style={{ color: color || "var(--text)" }}>
          <span style={{ color: "var(--accent)" }}>Ly</span>ria
        </span>
      )}
      <span className="kv-ly-label" style={{ color: mutedColor || "var(--muted)" }}>
        {text}
        <span className="kv-ly-dots" aria-hidden="true"><i /><i /><i /></span>
      </span>
    </div>
  );

  if (variant === "screen") return <div className="kv-ly-screen">{body}</div>;
  if (fill) return <div className="h-full flex items-center justify-center px-6">{body}</div>;
  return <div className={variant === "inline" ? "py-6" : "py-12 px-6"}>{body}</div>;
}
