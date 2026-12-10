import { User, LogOut } from "lucide-react";
import { useAuth } from "../contexts/AuthContext.js";
import Btn from "../components/common/Btn.jsx";
import LoginPrompt from "../components/common/LoginPrompt.jsx";
import ProfileHeader from "../components/profile/ProfileHeader.jsx";
import ProfileStats from "../components/profile/ProfileStats.jsx";
import TitlesSection from "../components/profile/TitlesSection.jsx";
import AchievementsSection from "../components/profile/AchievementsSection.jsx";
import ProfileEditor from "../components/profile/ProfileEditor.jsx";

export default function ProfilePage({ library, history, onLoginRequest }) {
  const { user, logout } = useAuth();

  if (!user) {
    return <LoginPrompt icon={User} message="Inicia sesión para ver tu perfil." onLoginRequest={onLoginRequest} />;
  }

  const chaptersRead = history.length;
  const completed = library.lib.completados.length;
  const favorites = library.lib.favoritos.length;

  const stats = [
    ["Capítulos leídos", chaptersRead], ["Completados", completed],
    ["Favoritos", favorites], ["XP", user.xp ?? 0],
  ];
  const achievements = [
    { done: chaptersRead >= 1, label: "Primer capítulo", icon: "★" },
    { done: chaptersRead >= 50, label: "Lector constante", icon: "·" },
    { done: chaptersRead >= 200, label: "Devorador de historias", icon: "▲" },
    { done: completed >= 5, label: "Finalizador", icon: "■" },
    { done: favorites >= 10, label: "Coleccionista", icon: "♥" },
  ];

  return (
    <div className="pt-3 pb-8 px-4">
      <ProfileHeader user={user} />
      <ProfileStats stats={stats} />
      <TitlesSection titles={Array.isArray(user.titles) ? user.titles : []} activeTitle={user.activeTitle || null} />
      <AchievementsSection achievements={achievements} />
      <ProfileEditor user={user} />
      <Btn variant="outline" className="w-full" onClick={logout}><LogOut size={15} /> Cerrar sesión</Btn>
    </div>
  );
}
