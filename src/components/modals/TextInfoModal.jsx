import { useT } from "../../hooks/useT.js";
import Modal from "../common/Modal.jsx";

export default function TextInfoModal({ titleKey, textKey, onClose }) {
  const t = useT();

  return (
    <Modal open onClose={onClose} title={t(titleKey)}>
      <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{t(textKey)}</p>
    </Modal>
  );
}
