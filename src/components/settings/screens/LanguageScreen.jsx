import { Globe, Languages } from "lucide-react";
import { LANGS } from "../../../constants/languages.js";
import { useLang } from "../../../contexts/LangContext.js";
import { useT } from "../../../hooks/useT.js";
import DrawerScreen from "../../navigation/DrawerScreen.jsx";
import OptionButton from "../OptionButton.jsx";

export default function LanguageScreen({ onBack, onClose }) {
  const t = useT();
  const { lang, setLang } = useLang();

  return (
    <DrawerScreen title={t("language")} icon={Languages} onBack={onBack} onClose={onClose}>
      <p className="text-sm font-semibold mb-3 flex items-center gap-1.5"><Globe size={15} /> {t("uiLanguage")}</p>
      <div className="space-y-2 mb-4">
        {LANGS.map((l, i) => (
          <OptionButton key={l.id} selected={lang === l.id} onClick={() => setLang(l.id)} animationDelay={i * 40}>{l.flag} {l.label}</OptionButton>
        ))}
      </div>
      <p className="text-[11px]" style={{ color: "var(--muted)" }}>{t("interfaceLangNote")}</p>
    </DrawerScreen>
  );
}
