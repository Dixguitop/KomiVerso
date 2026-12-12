import { useCallback } from "react";
import { useLang } from "../contexts/LangContext.js";
import { I18N } from "../constants/i18n/index.js";

export function useT() {
  const lang = useLang()?.lang || "es";
  return useCallback((key) => (I18N[lang] || I18N.es)[key] || I18N.es[key] || key, [lang]);
}
