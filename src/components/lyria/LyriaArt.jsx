import { useState } from "react";
import { resolvePose } from "../../constants/illustrations.js";

const SIZES = { xs: 56, sm: 120, md: 180, lg: 240, xl: 340 };
const WIDE_BOOST = 1.28;

/**
 * Ilustración de Lyria. Pide una ESCENA (ver constants/illustrations.js), no un archivo.
 * - Conserva la proporción original (width/height reales; nunca se deforma).
 * - Resplandor y sombra tintados con el acento del tema activo.
 * - Si la imagen no carga, no deja un icono roto: simplemente no se muestra.
 */
export default function LyriaArt({ scene, size = "md", eager = false, motion, aura = true, ground = true, inline = false, alt, className = "", style }) {
  const [failed, setFailed] = useState(false);
  const pose = resolvePose(scene);
  if (!pose || failed) return null;

  const base = typeof size === "number" ? size : SIZES[size] ?? SIZES.md;
  const width = Math.round(pose.wide ? base * WIDE_BOOST : base);
  const label = alt ?? pose.alt ?? "";
  const move = motion || pose.motion;
  const cls = ["kv-ly", aura && "kv-ly--aura", ground && !pose.round && "kv-ly--ground", pose.round && "kv-ly--round", inline && "kv-ly--inline", className].filter(Boolean).join(" ");

  return (
    <span className={cls} style={{ "--ly-w": `${width}px`, ...style }}>
      <img
        className={`kv-ly-img kv-ly-m-${move}`}
        src={pose.src}
        width={pose.w}
        height={pose.h}
        alt={label}
        aria-hidden={label ? undefined : true}
        loading={eager ? "eager" : "lazy"}
        fetchpriority={eager ? "high" : undefined}
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
      />
    </span>
  );
}
