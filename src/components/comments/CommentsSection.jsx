import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../../contexts/AuthContext.js";
import { useT } from "../../hooks/useT.js";
import LyriaLoader from "../lyria/LyriaLoader.jsx";
import LyriaState from "../lyria/LyriaState.jsx";
import { fetchComments, postComment, deleteComment } from "../../services/commentsService.js";
import CommentItem from "./CommentItem.jsx";
import CommentComposer from "./CommentComposer.jsx";

export default function CommentsSection({ mangaId, chapterId, onLoginRequest }) {
  const { user } = useAuth();
  const t = useT();
  const [comments, setComments] = useState(null);
  const [text, setText] = useState("");
  const [spoiler, setSpoiler] = useState(false);
  const [replyTo, setReplyTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [revealed, setRevealed] = useState(new Set());
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      setComments(await fetchComments(mangaId, chapterId));
    } catch {
      setComments([]);
    }
  }, [mangaId, chapterId]);

  useEffect(() => { setComments(null); load(); }, [load]);

  const post = async (parentId = null) => {
    if (!user) { onLoginRequest?.(); return; }
    const body = parentId ? replyText : text;
    if (!body.trim()) return;
    setBusy(true);
    try {
      await postComment({ mangaId, chapterId, texto: body.trim(), spoiler: parentId ? false : spoiler, parentId });
      if (parentId) { setReplyText(""); setReplyTo(null); } else { setText(""); setSpoiler(false); }
      await load();
    } catch (e) {
      alert(e.message || "No se pudo publicar el comentario");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id) => {
    if (!confirm("¿Borrar este comentario?")) return;
    try {
      await deleteComment(id);
      await load();
    } catch (e) {
      alert(e.message || "No se pudo borrar el comentario");
    }
  };

  const toggleReveal = useCallback((id) => {
    setRevealed(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleReply = useCallback((id) => setReplyTo(current => (current === id ? null : id)), []);

  return (
    <div className="px-4 mt-3">
      <div className="mb-3">
        <CommentComposer
          user={user}
          text={text}
          onTextChange={setText}
          spoiler={spoiler}
          onSpoilerChange={setSpoiler}
          busy={busy}
          onSubmit={() => post(null)}
          onLoginRequest={onLoginRequest}
        />
      </div>

      {comments === null ? <LyriaLoader variant="inline" /> : comments.length === 0 ? <LyriaState scene="success" compact title={t("lyNoCommentsTitle")} message={t("lyNoCommentsText")} /> : (
        <div className="space-y-3">
          {comments.map(c => (
            <CommentItem
              key={c.id}
              comment={c}
              currentUser={user}
              revealed={revealed}
              onToggleReveal={toggleReveal}
              replyTo={replyTo}
              onToggleReply={toggleReply}
              replyText={replyText}
              onReplyTextChange={setReplyText}
              busy={busy}
              onPostReply={post}
              onRemove={remove}
            />
          ))}
        </div>
      )}
    </div>
  );
}
