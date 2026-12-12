// Registro único de las ilustraciones de Lyria.
// Cada imagen se importa UNA sola vez aquí (Vite la empaqueta con hash, así no hay rutas rotas)
// y el resto de la app pide una ESCENA semántica ("error", "noResults"…), nunca un archivo.
import idle from "../assets/lyria/lyria-idle.webp";
import cry from "../assets/lyria/lyria-cry.webp";
import think from "../assets/lyria/lyria-think.webp";
import sleep from "../assets/lyria/lyria-sleep.webp";
import avatar from "../assets/lyria/lyria-avatar.webp";
import notfound from "../assets/lyria/lyria-404.webp";
import shrug from "../assets/lyria/lyria-shrug.webp";
import read from "../assets/lyria/lyria-read.webp";
import maintenance from "../assets/lyria/lyria-maintenance.webp";
import happy from "../assets/lyria/lyria-happy.webp";

// Poses: dimensiones reales (evitan saltos de layout y deformaciones) y movimiento por defecto.
// `wide` = composición apaisada; se amplía un poco para que su altura visual iguale a las verticales.
export const POSES = {
  idle:        { src: idle,        w: 563, h: 760, motion: "float" },
  cry:         { src: cry,         w: 701, h: 760, motion: "sob" },
  think:       { src: think,       w: 617, h: 760, motion: "sway" },
  sleep:       { src: sleep,       w: 760, h: 565, motion: "breathe", wide: true },
  avatar:      { src: avatar,      w: 512, h: 512, motion: "none", round: true },
  notfound:    { src: notfound,    w: 820, h: 656, motion: "sway", wide: true, alt: "404 · Página no encontrada" },
  shrug:       { src: shrug,       w: 587, h: 760, motion: "sway" },
  read:        { src: read,        w: 720, h: 714, motion: "float" },
  maintenance: { src: maintenance, w: 820, h: 656, motion: "wobble", wide: true, alt: "En mantenimiento" },
  happy:       { src: happy,       w: 716, h: 720, motion: "pop" },
};

// Distribución de uso: situación de la interfaz → pose.
//   welcome      bienvenida, invitación a iniciar sesión           → idle (tranquila, abrazando su peluche)
//   loading      pantalla de carga y carga de contenido            → sleep (dormida + rueda de carga)
//   reading      preparar capítulos, historial vacío               → read (leyendo)
//   empty        listas, favoritos, logros… sin contenido          → shrug (se encoge de hombros)
//   unavailable  obra no disponible, capítulos ausentes            → shrug
//   noResults    búsquedas sin resultados, sin recomendaciones     → think (pensativa con «?»)
//   error        errores inesperados, de conexión y de operación   → cry (llorando)
//   notFound     error 404                                         → notfound (cartel 404)
//   maintenance  mantenimiento y actualizaciones                   → maintenance (casco y llave)
//   success      éxito, logros, fin de capítulo, comentarios       → happy (guiño y corazón)
//   avatar       perfil sin foto, marca pequeña, avisos compactos  → avatar (retrato circular)
export const SCENES = {
  welcome: "idle",
  loading: "sleep",
  reading: "read",
  empty: "shrug",
  unavailable: "shrug",
  noResults: "think",
  error: "cry",
  notFound: "notfound",
  maintenance: "maintenance",
  success: "happy",
  avatar: "avatar",
};

export function resolvePose(scene) {
  return POSES[SCENES[scene]] || POSES[scene] || null;
}

// Precarga silenciosa: la imagen de error debe estar en caché ANTES de que falle la red.
const warmed = new Set();
export function warmScenes(scenes) {
  if (typeof Image === "undefined") return;
  scenes.forEach((scene) => {
    const pose = resolvePose(scene);
    if (!pose || warmed.has(pose.src)) return;
    warmed.add(pose.src);
    const img = new Image();
    img.decoding = "async";
    img.src = pose.src;
  });
}
