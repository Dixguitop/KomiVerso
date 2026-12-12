import { useT } from "../../hooks/useT.js";
import Btn from "../common/Btn.jsx";
import LyriaState from "../lyria/LyriaState.jsx";

// Resultado de enviar un reporte o una sugerencia: gracias con Lyria feliz.
export default function FeedbackSent({ message, onClose }) {
  const t = useT();
  return (
    <LyriaState scene="success" compact title={t("lyThanks")} message={message}>
      <Btn onClick={onClose}>{t("lyClose")}</Btn>
    </LyriaState>
  );
}

// Error de la operación, en línea y con Lyria triste (sustituye al alert()).
export function FeedbackError({ message }) {
  if (!message) return null;
  return <LyriaState scene="error" layout="row" message={message} className="mb-3 !p-0" />;
}
