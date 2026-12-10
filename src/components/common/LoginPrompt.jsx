import Btn from "./Btn.jsx";

export default function LoginPrompt({ icon: Icon, message, onLoginRequest }) {
  return (
    <div className="p-8 text-center">
      <Icon size={36} className="mx-auto mb-3" style={{ color: "var(--muted)" }} />
      <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>{message}</p>
      <Btn onClick={onLoginRequest}>Iniciar sesión</Btn>
    </div>
  );
}
