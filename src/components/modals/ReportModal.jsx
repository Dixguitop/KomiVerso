import { useState } from "react";
import { useT } from "../../hooks/useT.js";
import { useLang } from "../../contexts/LangContext.js";
import { sendReport } from "../../services/feedbackService.js";
import Modal from "../common/Modal.jsx";
import Btn from "../common/Btn.jsx";
import FeedbackSent, { FeedbackError } from "./FeedbackResult.jsx";

export default function ReportModal({ onClose }) {
  const t = useT();
  const { lang } = useLang();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (!text.trim() || busy) return;
    setError("");
    setBusy(true);
    try {
      await sendReport({ text: text.trim(), lang });
      setSent(true);
    } catch (e) {
      setError(e?.status === 429 ? e.message : t("reportError"));
      setBusy(false);
    }
  };

  return (
    <Modal open onClose={onClose} title={t("reportProblem")}>
      {sent ? <FeedbackSent message={t("reportSent")} onClose={onClose} /> : <>
      <textarea value={text} onChange={e => setText(e.target.value)} rows={4} placeholder={t("reportPlaceholder")} className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none mb-3" style={{ background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)" }} />
      <FeedbackError message={error} />
      <Btn className="w-full" onClick={submit} disabled={busy}>{busy ? t("sendingSuggestion") : t("sendReport")}</Btn>
      </>}
    </Modal>
  );
}
