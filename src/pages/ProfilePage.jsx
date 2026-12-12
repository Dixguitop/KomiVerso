import { useState, useMemo } from "react";
import { X, RotateCcw } from "lucide-react";
import { useAuth } from "../contexts/AuthContext.js";
import { useProfileData } from "../hooks/useProfileData.js";
import { useProfilePrefs } from "../hooks/useProfilePrefs.js";
import LoginPrompt from "../components/common/LoginPrompt.jsx";
import ProfileTabs, { PROFILE_TABS } from "../components/profile/ProfileTabs.jsx";
import SummaryTab from "../components/profile/tabs/SummaryTab.jsx";
import TitlesTab from "../components/profile/tabs/TitlesTab.jsx";
import AchievementsTab from "../components/profile/tabs/AchievementsTab.jsx";
import ActivityTab from "../components/profile/tabs/ActivityTab.jsx";
import StatsTab from "../components/profile/tabs/StatsTab.jsx";
import PrefsTab from "../components/profile/tabs/PrefsTab.jsx";
import EditTab from "../components/profile/tabs/EditTab.jsx";
import { Card } from "../components/profile/ui.jsx";
import LyriaArt from "../components/lyria/LyriaArt.jsx";
import LyriaLoader from "../components/lyria/LyriaLoader.jsx";

export default function ProfilePage({ library, history, nav, onLoginRequest }) {
  const { user, refreshUser } = useAuth();
  if (!user) {
    return <LoginPrompt message="Inicia sesión para ver tu perfil." onLoginRequest={onLoginRequest} />;
  }
  return <ProfileContent user={user} refreshUser={refreshUser} library={library} history={history} nav={nav} />;
}

function ProfileContent({ user, refreshUser, library, history, nav }) {
  const { prefs, setPrefs } = useProfilePrefs();
  const { data, loading, error, nuevos, reload, dismissNuevos } = useProfileData(user.id, refreshUser);
  const [tab, setTab] = useState(() => (PROFILE_TABS.some(t => t.id === prefs.defaultTab) ? prefs.defaultTab : "resumen"));

  // Respaldo mientras no hay datos del servidor (solo lo que ya se conoce en el dispositivo)
  const fallback = useMemo(() => ({
    chapters: history.length,
    completed: library.lib.completados.length,
    favorites: library.lib.favoritos.length,
  }), [history, library.lib]);

  const needsData = ["resumen", "titulos", "logros", "actividad", "estadisticas"].includes(tab);

  return (
    <div className="pt-3 pb-8 px-4">
      {nuevos && prefs.announceUnlocks && (
        <Card accent className="mb-3 flex items-start gap-3" role="status">
          <LyriaArt scene="success" size={72} aura={false} ground={false} inline className="flex-shrink-0" />
          <div className="flex-1 text-sm">
            <p className="font-bold">{nuevos.logros.length ? "¡Logros desbloqueados!" : "¡Títulos desbloqueados!"}{nuevos.xp ? ` +${nuevos.xp} XP` : ""}</p>
            <p className="text-xs" style={{ color: "var(--muted)" }}>{[...nuevos.logros.map(l => l.nombre), ...nuevos.titulos].join(" · ")}</p>
          </div>
          <button onClick={dismissNuevos} aria-label="Cerrar aviso" className="p-1"><X size={16} /></button>
        </Card>
      )}

      <ProfileTabs active={tab} onChange={setTab} />

      {needsData && loading && !data && <LyriaLoader variant="page" />}
      {needsData && error && !data && (
        <Card className="mb-4 flex items-center gap-3">
          <LyriaArt scene="error" size={64} aura={false} ground={false} inline className="flex-shrink-0" />
          <p className="text-xs flex-1" style={{ color: "var(--muted)" }}>{error}</p>
          <button onClick={reload} className="kv-chip flex items-center gap-1.5"><RotateCcw size={13} /> Reintentar</button>
        </Card>
      )}

      <div key={tab} className="kv-page-enter">
        {tab === "resumen" && (data || !loading) && <SummaryTab user={user} data={data} fallback={fallback} prefs={prefs} onGoTo={setTab} />}
        {tab === "titulos" && (data || !loading) && <TitlesTab user={user} data={data} />}
        {tab === "logros" && (data || !loading) && <AchievementsTab data={data} />}
        {tab === "actividad" && (data || !loading) && <ActivityTab data={data} history={history} prefs={prefs} nav={nav} />}
        {tab === "estadisticas" && (data || !loading) && <StatsTab data={data} prefs={prefs} />}
        {tab === "preferencias" && <PrefsTab prefs={prefs} setPrefs={setPrefs} />}
        {tab === "editar" && <EditTab user={user} />}
      </div>
    </div>
  );
}
