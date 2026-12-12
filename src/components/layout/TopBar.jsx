import { useRef, useLayoutEffect } from "react";
import { Menu, ChevronLeft, Download } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext.js";
import { useT } from "../../hooks/useT.js";
import { APK_DOWNLOAD_URL } from "../../constants/links.js";
import Btn from "../common/Btn.jsx";
import Avatar from "../common/Avatar.jsx";

export default function TopBar({ nav, onLoginRequest, canGoBack, goBack, onMenu }) {
  const t = useT();
  const { user } = useAuth();
  const ref = useRef(null);

  // Altura real de la barra superior: la usan elementos "sticky" debajo (p. ej. pestañas del perfil).
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const publish = () => document.documentElement.style.setProperty("--kv-topbar", `${el.offsetHeight}px`);
    publish();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(publish) : null;
    ro?.observe(el);
    window.addEventListener("resize", publish);
    return () => { ro?.disconnect(); window.removeEventListener("resize", publish); };
  }, []);

  return (
    <div ref={ref} className="sticky top-0 z-30 flex items-center justify-between px-4 py-3" style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
      <div className="flex items-center gap-1 min-w-0">
        <button onClick={onMenu} className="p-1 -ml-1 mr-0.5 shrink-0" style={{ color: "var(--text)" }} aria-label="Menu">
          <Menu size={22} />
        </button>
        {canGoBack && (
          <button onClick={goBack} className="p-1 shrink-0" style={{ color: "var(--text)" }} aria-label="Volver">
            <ChevronLeft size={22} />
          </button>
        )}
        <button onClick={() => nav("home")} className="font-black text-lg tracking-tight flex items-center gap-1.5 truncate">
          <span style={{ color: "var(--accent)" }}>Ly</span>ria
        </button>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <a
          href={APK_DOWNLOAD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold no-underline whitespace-nowrap max-w-[46vw] sm:max-w-none"
          style={{
            background: "var(--accent)",
            color: "#fff",
            boxShadow: "0 0 0 1px var(--accent-border, transparent)",
          }}
          aria-label="Descarga el APK"
          title="Descarga el APK"
        >
          <Download size={14} strokeWidth={2.5} className="shrink-0" />
          <span>Descarga el APK</span>
        </a>
        {user ? (
          <button onClick={() => nav("profile")} className="rounded-full">
            <Avatar user={user} className="w-7 h-7 rounded-full" textClassName="text-xs font-bold" fallbackText={(user.username || "?")[0].toUpperCase()} />
          </button>
        ) : (
          <Btn size="sm" onClick={onLoginRequest}>{t("enter")}</Btn>
        )}
      </div>
    </div>
  );
}
