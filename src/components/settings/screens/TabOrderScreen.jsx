import { ChevronUp, ChevronDown } from "lucide-react";
import { DEFAULT_TAB_ORDER, TAB_META } from "../../../constants/navigation.js";
import { useTheme } from "../../../contexts/ThemeContext.js";
import { useT } from "../../../hooks/useT.js";
import DrawerScreen from "../../navigation/DrawerScreen.jsx";
import Btn from "../../common/Btn.jsx";

function swap(order, a, b) {
  const next = [...order];
  [next[a], next[b]] = [next[b], next[a]];
  return next;
}

export default function TabOrderScreen({ onBack, onClose }) {
  const t = useT();
  const { tabOrder, setTabOrder } = useTheme();
  const order = tabOrder || DEFAULT_TAB_ORDER;

  return (
    <DrawerScreen title="Barra inferior" onBack={onBack} onClose={onClose}>
      <p className="text-xs mb-3" style={{ color: "var(--muted)" }}>Cambia el orden con las flechas. Las pestañas se muestran así.</p>
      <div className="space-y-2">
        {order.map((id, idx) => {
          const meta = TAB_META[id];
          if (!meta) return null;
          const Icon = meta.Icon;
          return (
            <div key={id} className="flex items-center gap-2 px-3 py-2.5 rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
              <Icon size={18} style={{ color: "var(--accent)" }} />
              <span className="text-sm font-medium flex-1">{t(meta.labelKey)}</span>
              <button disabled={idx === 0} onClick={() => setTabOrder(swap(order, idx - 1, idx))} className="p-1.5 rounded-lg disabled:opacity-30" style={{ background: "var(--surface2)" }}>
                <ChevronUp size={16} />
              </button>
              <button disabled={idx === order.length - 1} onClick={() => setTabOrder(swap(order, idx + 1, idx))} className="p-1.5 rounded-lg disabled:opacity-30" style={{ background: "var(--surface2)" }}>
                <ChevronDown size={16} />
              </button>
            </div>
          );
        })}
      </div>
      <Btn variant="outline" className="w-full mt-4" onClick={() => setTabOrder(DEFAULT_TAB_ORDER)}>Restablecer orden</Btn>
    </DrawerScreen>
  );
}
