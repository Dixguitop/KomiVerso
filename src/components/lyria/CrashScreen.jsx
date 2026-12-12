import { useContext } from "react";
import { LangContext } from "../../contexts/LangContext.js";
import { I18N } from "../../constants/i18n/index.js";
import LyriaState from "./LyriaState.jsx";

// Pantalla de error inesperado. Puede renderizarse FUERA de los proveedores (último recurso de
// main.jsx), por eso lee el idioma de forma segura y las variables llevan un valor de respaldo
// (el del tema por defecto «Tinta»).
export default function CrashScreen({ error, info }) {
  const lang = useContext(LangContext)?.lang || "es";
  const t = (key) => (I18N[lang] || I18N.es)[key] || I18N.es[key] || key;
  const btn = { background: "var(--accent, #E8543E)", color: "var(--on-accent, #fff)" };
  const ghost = { border: "1px solid var(--border, #262B36)", color: "var(--text, #ECEAE6)" };

  return (
    <div className="min-h-screen flex items-center justify-center py-6" style={{ background: "var(--bg, #0F1115)", color: "var(--text, #ECEAE6)" }}>
      <div className="w-full max-w-lg">
        <LyriaState scene="error" eager title={t("lyCrashTitle")} message={t("lyCrashText")}>
          <button className="px-4 py-2 rounded-lg text-sm font-medium" style={btn} onClick={() => window.location.reload()}>{t("lyReload")}</button>
          <button className="px-4 py-2 rounded-lg text-sm font-medium" style={ghost} onClick={() => window.location.assign("/")}>{t("lyGoHome")}</button>
        </LyriaState>
        <details className="mx-6 mt-2 text-xs" style={{ color: "var(--muted, #8B90A0)" }}>
          <summary className="cursor-pointer text-center">{t("lyTechDetails")}</summary>
          <pre className="mt-2 p-3 rounded-lg overflow-auto whitespace-pre-wrap" style={{ background: "var(--surface, #171A21)", border: "1px solid var(--border, #262B36)" }}>
            {String(error?.message || error)}
            {info?.componentStack}
          </pre>
        </details>
      </div>
    </div>
  );
}
