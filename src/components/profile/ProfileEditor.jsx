import { useState, useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext.js";
import Btn from "../common/Btn.jsx";

const SAVED_FEEDBACK_MS = 1500;
const INPUT_STYLE = { background: "var(--surface2)", border: "1px solid var(--border)" };

export default function ProfileEditor({ user }) {
  const { updateProfile } = useAuth();
  const [bio, setBio] = useState(user.bio || "");
  const [username, setUsername] = useState(user.username || "");
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!saved) return;
    const timer = setTimeout(() => setSaved(false), SAVED_FEEDBACK_MS);
    return () => clearTimeout(timer);
  }, [saved]);

  const save = async () => {
    setSaving(true);
    try {
      await updateProfile({ username, bio });
      setSaved(true);
    } catch (err) {
      alert("No se pudieron guardar los cambios: " + (err.message || "error desconocido"));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mb-5">
      <p className="text-xs mb-1.5" style={{ color: "var(--muted)" }}>Nombre de usuario</p>
      <input value={username} onChange={e => setUsername(e.target.value)} className="w-full px-3 py-2 rounded-lg text-sm mb-3 outline-none" style={INPUT_STYLE} />
      <p className="text-xs mb-1.5" style={{ color: "var(--muted)" }}>Biografía</p>
      <textarea value={bio} onChange={e => setBio(e.target.value)} rows={3} className="w-full px-3 py-2 rounded-lg text-sm outline-none resize-none" style={INPUT_STYLE} />
      <Btn size="sm" className="mt-2" disabled={saving} onClick={save}>{saving ? "Guardando…" : saved ? "Guardado ✓" : "Guardar cambios"}</Btn>
    </div>
  );
}
