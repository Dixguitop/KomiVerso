import { useRef, useLayoutEffect } from "react";
import { useT } from "../../hooks/useT.js";
import { useTheme } from "../../contexts/ThemeContext.js";
import { DEFAULT_TAB_ORDER, TAB_META } from "../../constants/navigation.js";

export default function BottomNav({ page, nav }) {
  const t = useT();
  const { tabOrder } = useTheme();
  const order = tabOrder || DEFAULT_TAB_ORDER;
  const ref = useRef(null);

  // Publica la altura real (incluida la safe area) para que barras flotantes se coloquen sobre ella.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const publish = () => document.documentElement.style.setProperty("--kv-bottom-nav", `${el.offsetHeight}px`);
    publish();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(publish) : null;
    ro?.observe(el);
    window.addEventListener("resize", publish);
    window.addEventListener("orientationchange", publish);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", publish);
      window.removeEventListener("orientationchange", publish);
      document.documentElement.style.removeProperty("--kv-bottom-nav");
    };
  }, []);

  return (
    <div ref={ref} className="fixed bottom-0 left-0 right-0 flex items-center justify-around py-2 z-40" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}>
      {order.map(key => {
        const meta = TAB_META[key];
        if (!meta) return null;
        const Icon = meta.Icon;
        return (
          <button key={key} onClick={() => nav(key)} className="flex flex-col items-center gap-0.5 px-3 py-1 transition-colors duration-200" style={{ color: page === key ? "var(--accent)" : "var(--muted)" }}>
            <Icon size={20} /><span className="text-[10px] font-medium">{t(meta.labelKey)}</span>
          </button>
        );
      })}
    </div>
  );
}
