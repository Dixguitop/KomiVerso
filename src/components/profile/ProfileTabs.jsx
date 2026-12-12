import { UserRound, Award, Trophy, Activity, BarChart3, SlidersHorizontal, Pencil } from "lucide-react";

export const PROFILE_TABS = [
  { id: "resumen", label: "Resumen", Icon: UserRound },
  { id: "titulos", label: "Títulos", Icon: Award },
  { id: "logros", label: "Logros", Icon: Trophy },
  { id: "actividad", label: "Actividad", Icon: Activity },
  { id: "estadisticas", label: "Estadísticas", Icon: BarChart3 },
  { id: "preferencias", label: "Preferencias", Icon: SlidersHorizontal },
  { id: "editar", label: "Editar perfil", Icon: Pencil },
];

export default function ProfileTabs({ active, onChange }) {
  return (
    <div className="kv-ptabs">
      <div className="kv-ptabs-scroll" role="tablist" aria-label="Secciones del perfil">
        {PROFILE_TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={active === id}
            onClick={(e) => { onChange(id); e.currentTarget.scrollIntoView?.({ inline: "center", block: "nearest", behavior: "smooth" }); }}
            className="kv-ptab"
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>
    </div>
  );
}
