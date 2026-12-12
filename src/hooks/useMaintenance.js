import { useEffect, useState } from "react";
import { MAINTENANCE_EVENT, isMaintenanceForced } from "../services/maintenance.js";

export function useMaintenance() {
  const [active, setActive] = useState(isMaintenanceForced);
  useEffect(() => {
    const on = () => setActive(true);
    window.addEventListener(MAINTENANCE_EVENT, on);
    return () => window.removeEventListener(MAINTENANCE_EVENT, on);
  }, []);
  return active;
}
