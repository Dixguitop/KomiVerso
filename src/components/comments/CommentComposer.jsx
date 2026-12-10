import { Send } from "lucide-react";
import Btn from "../common/Btn.jsx";
import Avatar from "../common/Avatar.jsx";

export default function CommentComposer({ user, text, onTextChange, spoiler, onSpoilerChange, busy, onSubmit, onLoginRequest }) {
  if (!user) {
    return (
      <button onClick={onLoginRequest} className="text-sm w-full text-center py-3 rounded-lg" style={{ background: "var(--surface2)", color: "var(--muted)" }}>Inicia sesión para comentar y dejar reseñas</button>
    );
  }

  return (
    <div className="flex gap-2 items-start">
      <Avatar user={user} className="w-8 h-8 rounded-full flex-shrink-0" textClassName="text-xs font-bold" fallbackText={user.username?.[0]?.toUpperCase()} />
      <div className="flex-1">
        <textarea value={text} onChange={e => onTextChange(e.target.value)} placeholder="Escribe un comentario…" rows={2} className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }} />
        <div className="flex items-center justify-between mt-1.5">
          <label className="flex items-center gap-1.5 text-xs" style={{ color: "var(--muted)" }}><input type="checkbox" checked={spoiler} onChange={e => onSpoilerChange(e.target.checked)} /> Contiene spoiler</label>
          <Btn size="sm" disabled={busy} onClick={onSubmit}><Send size={13} /> Publicar</Btn>
        </div>
      </div>
    </div>
  );
}
