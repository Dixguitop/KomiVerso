import { useT } from "../../hooks/useT.js";
import Btn from "./Btn.jsx";
import LyriaState from "../lyria/LyriaState.jsx";

export default function LoginPrompt({ message, onLoginRequest }) {
  const t = useT();
  return (
    <LyriaState scene="welcome" title={t("lyLoginTitle")} message={message}>
      <Btn onClick={onLoginRequest}>{t("login")}</Btn>
    </LyriaState>
  );
}
