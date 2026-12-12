import { SOCIAL_LINKS } from "../../constants/links.js";
import Modal from "../common/Modal.jsx";

function SocialLink({ emoji, label, url }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 w-full px-4 py-3 rounded-lg mb-2 text-sm font-medium" style={{ background: "var(--surface2)", color: "var(--text)" }}>
      <span className="text-lg">{emoji}</span>{label}
    </a>
  );
}

export default function SocialModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Comunidad y apoyo">
      <SocialLink emoji="🎮" label="Únete a nuestro Discord" url={SOCIAL_LINKS.discord} />
      <SocialLink emoji="🎵" label="Síguenos en TikTok" url={SOCIAL_LINKS.tiktok} />
      <SocialLink emoji="☕" label="Cómprame un café" url={SOCIAL_LINKS.kofi} />
      <p className="text-xs mt-2" style={{ color: "var(--muted)" }}>Lyria es gratuita para todos. Apoyar en Ko-fi es totalmente voluntario y no desbloquea funciones ni cambia tu cuenta.</p>
    </Modal>
  );
}
