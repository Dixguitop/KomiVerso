import { useState, useEffect, useCallback, useMemo } from "react";
import { AuthContext } from "./AuthContext.js";
import {
  loadSession, saveSession, clearSession, fetchCurrentUser,
  requestLoginCode, verifyLoginCode, updateRemoteProfile,
} from "../services/authService.js";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const session = await loadSession();
      if (session?.token && session?.user) {
        setUser(session.user);
        setToken(session.token);
        const freshUser = await fetchCurrentUser(session.token).catch(() => null);
        if (freshUser && JSON.stringify(freshUser) !== JSON.stringify(session.user)) {
          setUser(freshUser);
          await saveSession(session.token, freshUser);
        }
      }
      setReady(true);
    })();
  }, []);

  const verifyCode = useCallback(async (correo, codigo) => {
    const { token: newToken, user: sessionUser } = await verifyLoginCode(correo, codigo);
    await saveSession(newToken, sessionUser);
    setUser(sessionUser);
    setToken(newToken);
    return sessionUser;
  }, []);

  const logout = useCallback(async () => {
    await clearSession();
    setUser(null);
    setToken(null);
  }, []);

  const updateProfile = useCallback(async (patch) => {
    if (!user) return;
    const sessionUser = await updateRemoteProfile(patch);
    await saveSession(token, sessionUser);
    setUser(sessionUser);
  }, [user, token]);

  // Recarga el usuario desde el servidor (p. ej. tras ganar XP por logros) para no trabajar con XP antiguo.
  const refreshUser = useCallback(async () => {
    if (!token) return null;
    const fresh = await fetchCurrentUser(token);
    await saveSession(token, fresh);
    setUser(fresh);
    return fresh;
  }, [token]);

  const auth = useMemo(
    () => ({ user, ready, requestCode: requestLoginCode, verifyCode, logout, updateProfile, refreshUser }),
    [user, ready, verifyCode, logout, updateProfile, refreshUser]
  );

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}
