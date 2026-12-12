import { useEffect, useRef, useState } from "react";

const RESTORED_MS = 2800;

// online: estado actual · restored: true unos segundos después de recuperar la conexión.
export function useOnlineStatus() {
  const [online, setOnline] = useState(() => (typeof navigator === "undefined" ? true : navigator.onLine !== false));
  const [restored, setRestored] = useState(false);
  const wasOffline = useRef(false);

  useEffect(() => {
    let timer;
    const goOffline = () => { wasOffline.current = true; setRestored(false); setOnline(false); };
    const goOnline = () => {
      setOnline(true);
      if (!wasOffline.current) return;
      wasOffline.current = false;
      setRestored(true);
      timer = setTimeout(() => setRestored(false), RESTORED_MS);
    };
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => { clearTimeout(timer); window.removeEventListener("offline", goOffline); window.removeEventListener("online", goOnline); };
  }, []);

  return { online, restored };
}
