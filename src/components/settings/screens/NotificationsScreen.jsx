import { Bell } from "lucide-react";
import { useTheme } from "../../../contexts/ThemeContext.js";
import { useT } from "../../../hooks/useT.js";
import DrawerScreen from "../../navigation/DrawerScreen.jsx";
import PreferenceRow from "../PreferenceRow.jsx";
import Toggle from "../Toggle.jsx";

export default function NotificationsScreen({ onBack, onClose }) {
  const t = useT();
  const { notifPrefs, setNotifPrefs } = useTheme();

  return (
    <DrawerScreen title={t("notifications")} icon={Bell} onBack={onBack} onClose={onClose}>
      <PreferenceRow label="Actualizaciones de capítulos">
        <Toggle on={notifPrefs.chapterUpdates} onChange={(v) => setNotifPrefs({ chapterUpdates: v })} />
      </PreferenceRow>
      <PreferenceRow label="Novedades en favoritos">
        <Toggle on={notifPrefs.favorites} onChange={(v) => setNotifPrefs({ favorites: v })} />
      </PreferenceRow>
      <PreferenceRow label="Respuestas a comentarios">
        <Toggle on={notifPrefs.comments} onChange={(v) => setNotifPrefs({ comments: v })} />
      </PreferenceRow>
      <p className="text-[11px] mt-3" style={{ color: "var(--muted)" }}>Las preferencias se guardan en este dispositivo. Las notificaciones push requieren un servidor externo.</p>
    </DrawerScreen>
  );
}
