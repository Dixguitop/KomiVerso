import { useState } from "react";
import { SlidersHorizontal, LogOut, Check, AlertCircle } from "lucide-react";
import { useAuth } from "../../../contexts/AuthContext.js";
import { PROFILE_TABS } from "../ProfileTabs.jsx";
import { Card, SectionTitle } from "../ui.jsx";
import Btn from "../../common/Btn.jsx";

function Row({ title, hint, children }) {
  return (
    <div className="py-3" style={{ borderTop: "1px solid var(--border)" }}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0"><p className="text-sm font-semibold">{title}</p>{hint && <p className="text-[11px] leading-snug" style={{ color: "var(--muted)" }}>{hint}</p>}</div>
        {children.switch}
      </div>
      {children.chips && <div className="flex flex-wrap gap-1.5 mt-2.5">{children.chips}</div>}
    </div>
  );
}

export default function PrefsTab({ prefs, setPrefs }) {
  const { logout } = useAuth();
  const [status, setStatus] = useState(null);

  const change = async (patch) => {
    setStatus("saving");
    try { await setPrefs(patch); setStatus("saved"); } catch { setStatus("error"); }
  };
  const Switch = ({ on, onClick, label }) => <button role="switch" aria-checked={on} aria-label={label} onClick={onClick} className="kv-switch" />;
  const chips = (options, current, key, fmt = String) => options.map(o => (
    <button key={o} className="kv-chip" aria-pressed={current === o} onClick={() => change({ [key]: o })}>{fmt(o)}</button>
  ));

  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle icon={SlidersHorizontal} right={
          status && <span className="text-[11px] flex items-center gap-1" style={{ color: status === "error" ? "var(--text)" : "var(--accent)" }}>
            {status === "error" ? <><AlertCircle size={12} /> No se guardó</> : status === "saving" ? "Guardando…" : <><Check size={12} /> Guardado</>}
          </span>
        }>Preferencias del perfil</SectionTitle>

        <Row title="Pestaña inicial" hint="La sección que se abre al entrar al perfil.">
          {{ chips: PROFILE_TABS.filter(t => t.id !== "editar").map(t => (
            <button key={t.id} className="kv-chip" aria-pressed={prefs.defaultTab === t.id} onClick={() => change({ defaultTab: t.id })}>{t.label}</button>
          )) }}
        </Row>
        <Row title="Mostrar mi correo" hint="Oculta el correo en la cabecera del resumen.">
          {{ switch: <Switch on={prefs.showEmail} label="Mostrar correo" onClick={() => change({ showEmail: !prefs.showEmail })} /> }}
        </Row>
        <Row title="Avisar de logros nuevos" hint="Muestra un aviso al desbloquear logros o títulos.">
          {{ switch: <Switch on={prefs.announceUnlocks} label="Avisar de logros" onClick={() => change({ announceUnlocks: !prefs.announceUnlocks })} /> }}
        </Row>
        <Row title="Rango del gráfico de actividad" hint="Días que se muestran por defecto en Estadísticas.">
          {{ chips: chips([7, 14, 30, 90], prefs.activityDays, "activityDays", n => `${n} días`) }}
        </Row>
        <Row title="Capítulos recientes en Actividad" hint="Cuántas lecturas se listan.">
          {{ chips: chips([10, 20, 40], prefs.recentLimit, "recentLimit") }}
        </Row>
      </Card>

      <Card>
        <SectionTitle>Cuenta</SectionTitle>
        <Btn variant="outline" className="w-full !min-h-[46px]" onClick={logout}><LogOut size={16} /> Cerrar sesión</Btn>
      </Card>
    </div>
  );
}
