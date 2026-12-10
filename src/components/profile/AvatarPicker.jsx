import { useRef, useState } from "react";
import { Camera } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext.js";
import { squareCropToJpeg } from "../../utils/image.js";

const AVATAR_SIZE = 200;
const AVATAR_QUALITY = 0.8;

export default function AvatarPicker({ user }) {
  const { updateProfile } = useAuth();
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const avatar = await squareCropToJpeg(file, AVATAR_SIZE, AVATAR_QUALITY);
      await updateProfile({ avatar });
    } catch (err) {
      alert("No se pudo actualizar la foto de perfil: " + (err.message || "error desconocido"));
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <button onClick={() => fileRef.current?.click()} className="relative w-24 h-24 rounded-full overflow-hidden mb-3" style={{ background: "var(--surface2)" }}>
        {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-3xl font-bold">{user.username[0].toUpperCase()}</div>}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity" style={{ background: "rgba(0,0,0,0.4)" }}><Camera size={20} color="#fff" /></div>
        {uploading && <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold" style={{ background: "rgba(0,0,0,0.5)", color: "#fff" }}>Subiendo…</div>}
      </button>
      <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
    </>
  );
}
