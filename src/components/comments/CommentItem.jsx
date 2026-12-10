import { AlertTriangle, Reply, Send, X } from "lucide-react";
import Btn from "../common/Btn.jsx";
import Avatar from "../common/Avatar.jsx";
import { formatDate } from "../../utils/format.js";

export default function CommentItem({
  comment, isReply = false, currentUser, revealed, onToggleReveal,
  replyTo, onToggleReply, replyText, onReplyTextChange, busy, onPostReply, onRemove,
}) {
  const mine = currentUser?.id && comment.usuarioId === currentUser.id;
  const hidden = comment.spoiler && !revealed.has(comment.id);

  return (
    <div className="p-3 rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)", marginLeft: isReply ? 20 : 0 }}>
      <div className="flex items-center gap-2 mb-1.5">
        <Avatar user={comment.usuario} className="w-6 h-6 rounded-full flex-shrink-0" textClassName="text-[10px] font-bold" fallbackText={comment.usuario?.username?.[0]?.toUpperCase()} />
        <span className="text-xs font-semibold">{comment.usuario?.username}</span>
        <span className="text-[10px] ml-auto" style={{ color: "var(--muted)" }}>{formatDate(comment.creadoEn)}</span>
      </div>

      {hidden ? (
        <button onClick={() => onToggleReveal(comment.id)} className="text-xs px-2.5 py-1.5 rounded-lg flex items-center gap-1.5" style={{ background: "var(--surface2)", color: "var(--muted)" }}><AlertTriangle size={12} /> Mostrar spoiler</button>
      ) : (
        <p className="text-sm">{comment.texto}</p>
      )}

      <div className="flex items-center gap-3 mt-2">
        {!isReply && (
          <button onClick={() => onToggleReply(comment.id)} className="flex items-center gap-1 text-xs" style={{ color: "var(--muted)" }}><Reply size={13} /> Responder</button>
        )}
        {mine && (
          <button onClick={() => onRemove(comment.id)} className="flex items-center gap-1 text-xs" style={{ color: "var(--accent)" }}><X size={12} /> Borrar</button>
        )}
      </div>

      {replyTo === comment.id && (
        <div className="flex gap-2 items-start mt-2">
          <textarea value={replyText} onChange={e => onReplyTextChange(e.target.value)} placeholder="Escribe una respuesta…" rows={2} className="flex-1 px-3 py-2 rounded-lg text-sm outline-none resize-none" style={{ background: "var(--surface2)", border: "1px solid var(--border)" }} />
          <Btn size="sm" disabled={busy} onClick={() => onPostReply(comment.id)}><Send size={13} /></Btn>
        </div>
      )}

      {comment.replies?.length > 0 && (
        <div className="mt-2 space-y-2">
          {comment.replies.map(reply => (
            <CommentItem
              key={reply.id}
              comment={reply}
              isReply
              currentUser={currentUser}
              revealed={revealed}
              onToggleReveal={onToggleReveal}
              replyTo={replyTo}
              onToggleReply={onToggleReply}
              replyText={replyText}
              onReplyTextChange={onReplyTextChange}
              busy={busy}
              onPostReply={onPostReply}
              onRemove={onRemove}
            />
          ))}
        </div>
      )}
    </div>
  );
}
