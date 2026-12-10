import Btn from "../common/Btn.jsx";
import MangaCover from "./MangaCover.jsx";

const SKELETON_SLOTS = [0, 1, 2, 3, 4, 5, 6, 7, 8];

export default function SearchResults({ results, onRetry, onOpen }) {
  if (results === null) {
    return (
      <div className="grid grid-cols-3 gap-3">
        {SKELETON_SLOTS.map(i => <div key={i} className="rounded-xl animate-pulse" style={{ aspectRatio: "2/3", background: "var(--surface2)" }} />)}
      </div>
    );
  }

  if (results === "error") {
    return (
      <div className="text-center text-sm py-10" style={{ color: "var(--muted)" }}>
        <p className="mb-3">No se pudo conectar con KomiVerso, por favor ten paciencia y vuelve a intentarlo :).</p>
        <Btn size="sm" variant="outline" onClick={onRetry}>Reintentar</Btn>
      </div>
    );
  }

  if (results.length === 0) {
    return <p className="text-center text-sm py-10" style={{ color: "var(--muted)" }}>Sin resultados. Prueba con otros filtros.</p>;
  }

  return (
    <div className="grid grid-cols-3 gap-x-3 gap-y-4">
      {results.map(m => <MangaCover key={m.id} manga={m} onOpen={onOpen} showStatus />)}
    </div>
  );
}
