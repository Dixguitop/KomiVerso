import { useState } from "react";
import { useT } from "../../hooks/useT.js";
import { useLang } from "../../contexts/LangContext.js";
import { sendSuggestion } from "../../services/feedbackService.js";
import Modal from "../common/Modal.jsx";
import Btn from "../common/Btn.jsx";
import FeedbackSent, { FeedbackError } from "./FeedbackResult.jsx";

const LABEL_CLASS = "text-xs font-medium block mb-1";
const LABEL_STYLE = { color: "var(--muted)" };
const INPUT_STYLE = { background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)" };

export default function SuggestionModal({ onClose }) {
  const t = useT();
  const { lang } = useLang();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [help, setHelp] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    if (!title.trim() || !desc.trim() || !help.trim()) { setError(t("suggestionMissing")); return; }
    setError("");
    setBusy(true);
    try {
      await sendSuggestion({ title: title.trim(), desc: desc.trim(), help: help.trim(), lang });
      setSent(true);
    } catch (e) {
      setError(e?.status === 429 ? e.message : t("suggestionError"));
      setBusy(false);
    }
  };

  return (
    <Modal open onClose={onClose} title={t("suggestion")}>
      {sent ? <FeedbackSent message={t("suggestionSent")} onClose={onClose} /> : <>
      <label className={LABEL_CLASS} style={LABEL_STYLE}>{t("suggestionTitleLabel")}</label>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder={t("suggestionTitlePh")} className="w-full px-3 py-2 rounded-lg text-sm outline-none mb-3" style={INPUT_STYLE} />

      <label className={LABEL_CLASS} style={LABEL_STYLE}>{t("suggestionDescLabel")}</label>
      <textarea value={desc} onChange={e => setDesc(e.target.value)} rows={3} placeholder={t("suggestionDescPh")} className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none mb-3" style={INPUT_STYLE} />

      <label className={LABEL_CLASS} style={LABEL_STYLE}>{t("suggestionHelpLabel")}</label>
      <textarea value={help} onChange={e => setHelp(e.target.value)} rows={3} placeholder={t("suggestionHelpPh")} className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none mb-3" style={INPUT_STYLE} />

      <FeedbackError message={error} />
      <Btn className="w-full" onClick={submit} disabled={busy}>{busy ? t("sendingSuggestion") : t("sendSuggestion")}</Btn>
      </>}
    </Modal>
  );
}
