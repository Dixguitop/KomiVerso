import LyriaArt from "../lyria/LyriaArt.jsx";

// Sin foto: iniciales (comentarios, menús) o, con `lyriaFallback`, el retrato de Lyria (perfil).
export default function Avatar({ user, className, textClassName = "", fallbackText, lyriaFallback = false }) {
  return (
    <div className={`${className} overflow-hidden flex items-center justify-center ${textClassName}`} style={{ background: "var(--surface2)" }}>
      {user?.avatar
        ? <img src={user.avatar} className="w-full h-full object-cover" alt="" />
        : lyriaFallback
          ? <LyriaArt scene="avatar" size={256} aura={false} ground={false} />
          : fallbackText}
    </div>
  );
}
