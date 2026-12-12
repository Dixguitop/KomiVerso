import LyriaArt from "./LyriaArt.jsx";

const ALERT_SCENES = new Set(["error", "notFound"]);

/**
 * Estado completo con ilustración: vacío, error, sin resultados, éxito…
 * `layout="stack"` (centrado, por defecto) o `"row"` (compacto, en línea).
 * `color` / `mutedColor` permiten usarlo sobre fondos propios (p. ej. el lector).
 */
export default function LyriaState({
  scene, title, message, children, layout = "stack", compact = false, size,
  eager = false, color, mutedColor, srTitle, artAlt, className = "",
}) {
  const row = layout === "row";
  const artSize = size ?? (row ? "xs" : compact ? "sm" : "md");
  const role = ALERT_SCENES.has(scene) ? "alert" : "status";
  const cls = ["kv-ly-state", compact && "kv-ly-state--compact", row && "kv-ly-state--row", className].filter(Boolean).join(" ");

  return (
    <div className={cls} role={role}>
      <LyriaArt scene={scene} size={artSize} eager={eager} alt={artAlt} aura={!row} ground={!row} />
      <div className={row ? "min-w-0 flex-1" : "contents"}>
        {srTitle && <h1 className="sr-only">{srTitle}</h1>}
        {title && <h2 className="kv-ly-title kv-ly-rise" style={{ color: color || "var(--text)", "--d": "120ms" }}>{title}</h2>}
        {message && <p className="kv-ly-text kv-ly-rise" style={{ color: mutedColor || "var(--muted)", "--d": "190ms" }}>{message}</p>}
        {children && <div className="kv-ly-actions kv-ly-rise" style={{ "--d": "260ms" }}>{children}</div>}
      </div>
    </div>
  );
}
