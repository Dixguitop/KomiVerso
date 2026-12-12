import { X, ChevronRight } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext.js";
import { useT } from "../../hooks/useT.js";
import Btn from "../common/Btn.jsx";
import Avatar from "../common/Avatar.jsx";
import LyriaArt from "../lyria/LyriaArt.jsx";

export default function DrawerMenu({ categories, onClose, onSelectCategory, onOpenProfile, onLogin }) {
  const t = useT();
  const { user } = useAuth();

  return (
    <div className="fixed inset-0 z-[90]" onClick={onClose}>
      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.45)" }} />
      <div
        className="absolute top-0 left-0 bottom-0 w-[82%] max-w-xs overflow-y-auto kv-drawer-enter shadow-2xl"
        style={{ background: "var(--surface)", borderRight: "1px solid var(--border)" }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-4" style={{ borderBottom: "1px solid var(--border)" }}>
          <span className="font-black text-lg tracking-tight flex items-center gap-2"><LyriaArt scene="avatar" size={32} aura={false} ground={false} inline /><span><span style={{ color: "var(--accent)" }}>Ly</span>ria</span></span>
          <button onClick={onClose} style={{ color: "var(--muted)" }}><X size={20} /></button>
        </div>
        {user ? (
          <button onClick={onOpenProfile} className="w-full flex items-center gap-3 px-4 py-3 text-left" style={{ borderBottom: "1px solid var(--border)" }}>
            <Avatar user={user} className="w-10 h-10 rounded-full" textClassName="text-sm font-bold" fallbackText={user.username[0].toUpperCase()} />
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{user.username}</p>
              <p className="text-[11px] truncate" style={{ color: "var(--muted)" }}>{user.email}</p>
            </div>
          </button>
        ) : (
          <div className="px-4 py-3" style={{ borderBottom: "1px solid var(--border)" }}>
            <Btn size="sm" className="w-full" onClick={onLogin}>{t("enter")}</Btn>
          </div>
        )}
        <div className="py-1">
          {categories.map(({ id, title, Icon }) => (
            <button
              key={id}
              onClick={() => onSelectCategory(id)}
              className="w-full flex items-center justify-between px-4 py-3.5 text-left"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <span className="flex items-center gap-3 text-sm font-semibold">
                <Icon size={20} style={{ color: "var(--accent)" }} />
                {title}
              </span>
              <ChevronRight size={18} style={{ color: "var(--muted)" }} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
