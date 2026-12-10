import { useState } from "react";
import { Loader } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext.js";
import Modal from "../common/Modal.jsx";
import Field from "../common/Field.jsx";
import Btn from "../common/Btn.jsx";

export default function AuthModals({ authModal, setAuthModal }) {
  const { requestCode, verifyCode } = useAuth();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState("");

  const clearMessages = () => { setErr(""); setOk(""); };
  const close = () => { setAuthModal(null); setEmail(""); setCode(""); clearMessages(); };

  const doRequest = async () => {
    clearMessages();
    if (!email.trim()) return setErr("Ingresa tu correo.");
    setBusy(true);
    try {
      await requestCode(email);
      setOk("Te enviamos un código a tu correo.");
      setAuthModal("verify");
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };

  const doVerify = async () => {
    clearMessages();
    if (!code) return setErr("Introduce el código de 6 dígitos.");
    setBusy(true);
    try {
      await verifyCode(email, code);
      close();
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };

  const doResend = async () => {
    clearMessages();
    setBusy(true);
    try {
      await requestCode(email);
      setOk("Código reenviado.");
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  };

  const backToLogin = () => { setCode(""); clearMessages(); setAuthModal("login"); };

  return (
    <>
      <Modal open={authModal === "login"} onClose={close} title="Entrar">
        <Field label="Correo" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="tucorreo@ejemplo.com" />
        {err && <p className="text-xs mb-3" style={{ color: "#EF4444" }}>{err}</p>}
        <Btn onClick={doRequest} disabled={busy} className="w-full mb-3">{busy ? <Loader size={16} className="animate-spin" /> : "Enviar código"}</Btn>
        <p className="text-[11px]" style={{ color: "var(--muted)" }}>Te mandamos un código de 6 dígitos a tu correo. Si no tienes cuenta, se crea automáticamente.</p>
      </Modal>

      <Modal open={authModal === "verify"} onClose={close} title="Verificar correo">
        <p className="text-sm mb-3" style={{ color: "var(--muted)" }}>
          Introduce el código enviado a <strong style={{ color: "var(--text)" }}>{email || "tu correo"}</strong>.
        </p>
        <Field label="Código de 6 dígitos" value={code} onChange={e => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="123456" inputMode="numeric" />
        {err && <p className="text-xs mb-3" style={{ color: "#EF4444" }}>{err}</p>}
        {ok && <p className="text-xs mb-3" style={{ color: "#22C55E" }}>{ok}</p>}
        <Btn onClick={doVerify} disabled={busy} className="w-full mb-2">{busy ? <Loader size={16} className="animate-spin" /> : "Verificar y entrar"}</Btn>
        <button onClick={doResend} disabled={busy} className="w-full text-xs py-2" style={{ color: "var(--accent)" }}>Reenviar código</button>
        <div className="text-xs text-center mt-2">
          <button style={{ color: "var(--muted)" }} onClick={backToLogin}>Volver</button>
        </div>
      </Modal>
    </>
  );
}
