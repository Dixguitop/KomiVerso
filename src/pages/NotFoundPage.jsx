import { SearchX, WifiOff } from "lucide-react";
import Btn from "../components/common/Btn.jsx";

export default function NotFoundPage({ nav, variant = "notfound", onRetry }) {
  const isError = variant === "error";
  const Icon = isError ? WifiOff : SearchX;
  return (
    <div className="px-6 py-16 text-center kv-page-enter">
      <div className="mx-auto mb-5 w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "var(--surface2)", color: "var(--accent)" }}>
        <Icon size={30} />
      </div>
      <h1 className="text-xl font-black tracking-tight" style={{ color: "var(--text)" }}>
        {isError ? "No se pudo cargar" : <><span style={{ color: "var(--accent)" }}>404</span> · Obra no encontrada</>}
      </h1>
      <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
        {isError
          ? "Hubo un problema de conexión con el servidor. Inténtalo de nuevo."
          : "Este enlace no corresponde a ninguna obra ni sección de KōmiVerso."}
      </p>
      <div className="mt-6 flex justify-center gap-2">
        {isError && onRetry && <Btn onClick={onRetry}>Reintentar</Btn>}
        <Btn variant={isError ? "outline" : "solid"} onClick={() => nav("home")}>Ir al inicio</Btn>
        <Btn variant="outline" onClick={() => nav("search")}>Buscar obras</Btn>
      </div>
    </div>
  );
}
