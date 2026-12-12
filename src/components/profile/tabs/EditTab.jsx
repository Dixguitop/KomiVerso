import { useEffect, useMemo, useRef, useState } from "react";
import { Camera, ImagePlus, Trash2, Save, Check, AlertCircle, Loader2, RotateCcw, Pencil } from "lucide-react";
import { useAuth } from "../../../contexts/AuthContext.js";
import { squareCropToJpeg } from "../../../utils/image.js";
import Avatar from "../../common/Avatar.jsx";
import { Card, SectionTitle } from "../ui.jsx";

const AVATAR_SIZE = 200;
const AVATAR_QUALITY = 0.8;
const BIO_MAX = 300;

// Mismas reglas que valida el servidor (auth.js → PATCH /profile).
function validateUsername(value) {
  const v = value.trim();
  if (!v) return "El nombre de usuario no puede estar vacío.";
  if (v.length < 3 || v.length > 20) return "Debe tener entre 3 y 20 caracteres.";
  if (!/^[a-zA-Z0-9_]+$/.test(v)) return "Solo letras, números y guion bajo.";
  return "";
}

export default function EditTab({ user }) {
  const { updateProfile } = useAuth();
  const fileRef = useRef(null);
  const [username, setUsername] = useState(user.username || "");
  const [bio, setBio] = useState(user.bio || "");
  const [avatarDraft, setAvatarDraft] = useState(null); // dataURL preparado, aún sin guardar
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | saving | saved | error
  const [message, setMessage] = useState("");
  const [imgBusy, setImgBusy] = useState(false);

  const usernameError = validateUsername(username);
  const preview = removeAvatar ? null : avatarDraft || user.avatar || null;

  const dirty = useMemo(
    () => username.trim() !== (user.username || "") || bio !== (user.bio || "") || avatarDraft !== null || removeAvatar,
    [username, bio, avatarDraft, removeAvatar, user]
  );

  useEffect(() => {
    if (status !== "saved") return;
    const t = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(t);
  }, [status]);

  const pickFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) { setStatus("error"); setMessage("Elige un archivo de imagen."); return; }
    setImgBusy(true);
    try {
      setAvatarDraft(await squareCropToJpeg(file, AVATAR_SIZE, AVATAR_QUALITY));
      setRemoveAvatar(false);
      setStatus("idle");
    } catch (err) {
      setStatus("error");
      setMessage(err.message || "No se pudo leer la imagen.");
    } finally {
      setImgBusy(false);
    }
  };

  const discard = () => {
    setUsername(user.username || ""); setBio(user.bio || ""); setAvatarDraft(null); setRemoveAvatar(false); setStatus("idle"); setMessage("");
  };

  const save = async () => {
    if (usernameError || status === "saving") return;
    const patch = {};
    if (username.trim() !== (user.username || "")) patch.username = username.trim();
    if (bio !== (user.bio || "")) patch.bio = bio;
    if (avatarDraft) patch.avatar = avatarDraft;
    else if (removeAvatar) patch.avatar = null;
    if (!Object.keys(patch).length) return;

    setStatus("saving");
    setMessage("");
    try {
      await updateProfile(patch); // una sola petición: foto, nombre y biografía se guardan juntos
      setAvatarDraft(null);
      setRemoveAvatar(false);
      setStatus("saved");
    } catch (err) {
      setStatus("error");
      setMessage(err.message || "No se pudieron guardar los cambios.");
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle icon={Camera}>Foto de perfil</SectionTitle>
        <div className="flex items-center gap-4">
          <button onClick={() => fileRef.current?.click()} className="relative flex-shrink-0 rounded-full" aria-label="Cambiar foto" style={{ boxShadow: avatarDraft ? "0 0 0 3px var(--accent)" : "0 0 0 1px var(--border)" }}>
            <Avatar user={{ avatar: preview }} lyriaFallback className="w-24 h-24 rounded-full text-3xl font-bold" fallbackText={(username || user.username || "?")[0].toUpperCase()} />
            <span className="absolute -bottom-1 -right-1 kv-badge w-9 h-9 rounded-full" style={{ background: "var(--surface)" }}>
              {imgBusy ? <Loader2 size={16} className="animate-spin" /> : <Camera size={16} />}
            </span>
          </button>
          <div className="flex-1 min-w-0 space-y-2">
            <button className="kv-chip w-full flex items-center justify-center gap-1.5" onClick={() => fileRef.current?.click()}><ImagePlus size={15} /> {avatarDraft ? "Elegir otra imagen" : "Elegir imagen"}</button>
            {(preview) && <button className="kv-chip w-full flex items-center justify-center gap-1.5" onClick={() => { setAvatarDraft(null); setRemoveAvatar(!!user.avatar); }}><Trash2 size={15} /> Quitar foto</button>}
            {avatarDraft && <p className="text-[11px]" style={{ color: "var(--accent)" }}>Vista previa: se guardará al pulsar «Guardar cambios».</p>}
          </div>
        </div>
        <input ref={fileRef} type="file" accept="image/*" onChange={pickFile} className="hidden" />
      </Card>

      <Card>
        <SectionTitle icon={Pencil}>Información</SectionTitle>
        <label className="block text-xs mb-1.5" htmlFor="kv-username" style={{ color: "var(--muted)" }}>Nombre de usuario</label>
        <input id="kv-username" className="kv-input" value={username} maxLength={30} autoCapitalize="none" autoCorrect="off" spellCheck={false}
          aria-invalid={!!usernameError} onChange={e => { setUsername(e.target.value); setStatus("idle"); }} />
        <p className="text-[11px] mt-1 min-h-[16px]" style={{ color: usernameError ? "var(--accent)" : "var(--muted)" }}>{usernameError || "Letras, números y guion bajo (3–20)."}</p>

        <label className="block text-xs mt-3 mb-1.5" htmlFor="kv-bio" style={{ color: "var(--muted)" }}>Biografía</label>
        <textarea id="kv-bio" className="kv-input resize-none" rows={4} value={bio} maxLength={BIO_MAX} placeholder="Cuéntanos qué te gusta leer…"
          onChange={e => { setBio(e.target.value); setStatus("idle"); }} />
        <p className="text-[11px] mt-1 text-right" style={{ color: bio.length >= BIO_MAX ? "var(--accent)" : "var(--muted)" }}>{bio.length} / {BIO_MAX}</p>
      </Card>

      <div className="space-y-2">
        <div className="min-h-[20px] text-xs flex items-center gap-1.5" role="status" aria-live="polite">
          {status === "saving" && <><Loader2 size={14} className="animate-spin" style={{ color: "var(--accent)" }} /> Guardando…</>}
          {status === "saved" && <span className="flex items-center gap-1.5" style={{ color: "var(--accent)" }}><Check size={14} /> Cambios guardados</span>}
          {status === "error" && <span className="flex items-center gap-1.5"><AlertCircle size={14} style={{ color: "var(--accent)" }} /> {message || "Error al guardar"}</span>}
          {status === "idle" && dirty && <span style={{ color: "var(--muted)" }}>Tienes cambios sin guardar.</span>}
        </div>
        <button onClick={save} disabled={!dirty || !!usernameError || status === "saving"} className="w-full min-h-[52px] rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
          style={{ background: "var(--accent)", color: "var(--on-accent)", opacity: !dirty || usernameError ? 0.45 : 1 }}>
          {status === "saving" ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />} Guardar cambios
        </button>
        {dirty && status !== "saving" && <button onClick={discard} className="w-full min-h-[44px] text-sm flex items-center justify-center gap-1.5" style={{ color: "var(--muted)" }}><RotateCcw size={14} /> Descartar cambios</button>}
      </div>
    </div>
  );
}
