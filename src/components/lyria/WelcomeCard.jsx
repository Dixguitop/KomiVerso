import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useT } from "../../hooks/useT.js";
import { readStorage, writeStorage } from "../../services/storageService.js";
import Btn from "../common/Btn.jsx";
import LyriaArt from "./LyriaArt.jsx";

const STORAGE_KEY = "welcomeSeen";

// Bienvenida que se muestra una sola vez a quien aún no ha iniciado sesión.
export default function WelcomeCard({ onLogin }) {
  const t = useT();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let alive = true;
    readStorage(STORAGE_KEY).then(seen => { if (alive && !seen) setShow(true); });
    return () => { alive = false; };
  }, []);

  if (!show) return null;

  const dismiss = () => { setShow(false); writeStorage(STORAGE_KEY, true); };
  const login = () => { dismiss(); onLogin?.(); };

  return (
    <section className="kv-card kv-card-accent mx-4 mb-4 relative flex items-center gap-3 !py-3 !pl-3 !pr-4 kv-page-enter" aria-label={t("lyWelcomeTitle")}>
      <LyriaArt scene="success" size={92} eager motion="pop" ground={false} inline className="flex-shrink-0" />
      <div className="min-w-0 flex-1">
        <h2 className="font-black text-base leading-tight">{t("lyWelcomeTitle")}</h2>
        <p className="text-xs mt-1 leading-snug" style={{ color: "var(--muted)" }}>{t("lyWelcomeText")}</p>
        <div className="flex gap-2 mt-2.5">
          <Btn size="sm" onClick={login}>{t("login")}</Btn>
          <Btn size="sm" variant="ghost" onClick={dismiss}>{t("lyWelcomeCta")}</Btn>
        </div>
      </div>
      <button onClick={dismiss} aria-label={t("lyClose")} className="absolute top-2 right-2 p-1" style={{ color: "var(--muted)" }}><X size={15} /></button>
    </section>
  );
}
