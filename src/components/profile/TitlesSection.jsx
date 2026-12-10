import { Award } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext.js";

export default function TitlesSection({ titles, activeTitle }) {
  const { updateProfile } = useAuth();

  const setActiveTitle = async (title) => {
    try {
      await updateProfile({ activeTitle: title });
    } catch (e) {
      alert("No se pudo cambiar el título: " + (e.message || "error"));
    }
  };

  return (
    <div className="mb-5">
      <p className="text-xs font-semibold mb-2 flex items-center gap-1.5"><Award size={14} /> Títulos</p>
      {titles.length === 0 ? (
        <p className="text-xs" style={{ color: "var(--muted)" }}>Lee capítulos para desbloquear títulos.</p>
      ) : (
        <div className="flex gap-2 flex-wrap">
          {titles.map(title => {
            const active = activeTitle === title;
            return (
              <button
                key={title}
                onClick={() => setActiveTitle(active ? null : title)}
                className="text-xs px-2.5 py-1.5 rounded-full font-medium"
                style={{
                  background: active ? "var(--accent)" : "var(--surface2)",
                  color: active ? "#fff" : "var(--text)",
                  border: active ? "none" : "1px solid var(--border)",
                }}
              >
                {title}{active ? " ✓" : ""}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
