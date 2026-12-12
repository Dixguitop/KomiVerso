import { useT } from "../../hooks/useT.js";
import Btn from "../common/Btn.jsx";
import LyriaState from "./LyriaState.jsx";

// La ilustración ya incluye el rótulo «En mantenimiento»; aquí solo se añade el contexto y el reintento.
export default function MaintenanceScreen() {
  const t = useT();
  return (
    <div className="max-w-lg mx-auto w-full min-h-screen flex items-center justify-center kv-page-enter">
      <LyriaState scene="maintenance" size="xl" eager srTitle={t("lyMaintTitle")} message={t("lyMaintText")}>
        <Btn variant="outline" onClick={() => window.location.reload()}>{t("retry")}</Btn>
      </LyriaState>
    </div>
  );
}
