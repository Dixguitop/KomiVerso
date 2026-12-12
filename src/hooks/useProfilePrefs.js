import { useCallback, useMemo } from "react";
import { useAuth } from "../contexts/AuthContext.js";

export const DEFAULT_PROFILE_PREFS = {
  defaultTab: "resumen",
  showEmail: true,
  activityDays: 14,
  recentLimit: 20,
  announceUnlocks: true,
};

/** Preferencias del perfil: se guardan en la cuenta (Usuario.prefs), así viajan entre dispositivos. */
export function useProfilePrefs() {
  const { user, updateProfile } = useAuth();
  const prefs = useMemo(() => ({ ...DEFAULT_PROFILE_PREFS, ...(user?.prefs && typeof user.prefs === "object" ? user.prefs : {}) }), [user?.prefs]);

  const setPrefs = useCallback(async (patch) => {
    await updateProfile({ prefs: { ...prefs, ...patch } });
  }, [prefs, updateProfile]);

  return { prefs, setPrefs };
}
