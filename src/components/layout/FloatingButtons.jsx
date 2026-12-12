import { Heart } from "lucide-react";
import { useDraggableFab } from "../../hooks/useDraggableFab.js";

const FAB_SIZE = 44;

export default function FloatingButtons({ onOpenSocial }) {
  const { pos, handleClick, dragHandlers } = useDraggableFab(FAB_SIZE);

  if (!pos) return null;
  return (
    <div
      className="kv-fab fixed z-50 select-none"
      style={{ left: pos.x, top: pos.y, cursor: "grab", touchAction: "none" }}
      {...dragHandlers}
    >
      <button onClick={handleClick(onOpenSocial)} aria-label="Comunidad y apoyo" className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform" style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--accent)" }}>
        <Heart size={19} />
      </button>
    </div>
  );
}
