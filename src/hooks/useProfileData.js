import { useState, useEffect, useCallback, useRef } from "react";
import { syncProfile } from "../services/profileService.js";

const MAX_DAYS = 90;

/** Carga (y sincroniza) los datos reales del perfil: estadísticas, actividad, logros y títulos. */
export function useProfileData(userId, refreshUser) {
  const [state, setState] = useState({ data: null, loading: true, error: null, nuevos: null });
  const refreshRef = useRef(refreshUser);
  refreshRef.current = refreshUser;

  const load = useCallback(async () => {
    if (!userId) return;
    setState(s => ({ ...s, loading: true, error: null }));
    try {
      const data = await syncProfile(MAX_DAYS);
      const gained = data.nuevos && (data.nuevos.logros.length || data.nuevos.titulos.length) ? data.nuevos : null;
      setState({ data, loading: false, error: null, nuevos: gained });
      if (gained) await refreshRef.current?.().catch(() => {});
    } catch (e) {
      setState(s => ({ ...s, loading: false, error: e.message || "No se pudo cargar el perfil" }));
    }
  }, [userId]);

  useEffect(() => { load(); }, [load]);

  const dismissNuevos = useCallback(() => setState(s => ({ ...s, nuevos: null })), []);
  return { ...state, reload: load, dismissNuevos };
}
