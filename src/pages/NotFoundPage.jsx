import { useT } from "../hooks/useT.js";
import Btn from "../components/common/Btn.jsx";
import LyriaState from "../components/lyria/LyriaState.jsx";

export default function NotFoundPage({ nav, variant = "notfound", onRetry }) {
  const t = useT();
  const isError = variant === "error";

  return (
    <div className="kv-page-enter py-6">
      <LyriaState
        scene={isError ? "error" : "notFound"}
        size={isError ? "lg" : "xl"}
        eager
        srTitle={isError ? undefined : "404 · Página no encontrada"}
        title={isError ? t("lyErrorTitle") : undefined}
        message={isError ? t("lyErrorText") : t("lyNotFoundText")}
      >
        {isError && onRetry && <Btn onClick={onRetry}>{t("retry")}</Btn>}
        <Btn variant={isError ? "outline" : "solid"} onClick={() => nav("home")}>{t("lyGoHome")}</Btn>
        <Btn variant="outline" onClick={() => nav("search")}>{t("lySearchWorks")}</Btn>
      </LyriaState>
    </div>
  );
}
