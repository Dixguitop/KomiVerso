import { useT } from "../../hooks/useT.js";
import { useOnlineStatus } from "../../hooks/useOnlineStatus.js";
import LyriaArt from "./LyriaArt.jsx";

// Aviso flotante: sin conexión (avatar) y «conexión restablecida» (unos segundos).
export default function OfflineBanner() {
  const t = useT();
  const { online, restored } = useOnlineStatus();
  if (online && !restored) return null;

  return (
    <div className="kv-ly-banner" role="status" aria-live="polite">
      <div>
        <LyriaArt scene="avatar" size={40} aura={false} ground={false} inline motion={online ? "pop" : "sob"} />
        <div className="min-w-0">
          <p className="text-sm font-bold leading-tight">{online ? t("lyBackOnline") : t("lyOfflineTitle")}</p>
          {!online && <p className="text-[11px] leading-snug" style={{ color: "var(--muted)" }}>{t("lyOfflineText")}</p>}
        </div>
      </div>
    </div>
  );
}
