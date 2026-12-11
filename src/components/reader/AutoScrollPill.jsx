import { Play, Pause, Minus, Plus, X } from "lucide-react";
import { speedToPxPerSec, clampSpeed } from "../../utils/autoScroll.js";

const STEP = 5;

export default function AutoScrollPill({ hidden, paused, speed, onTogglePause, onSpeed, onStop }) {
  return (
    <div className={`kv-r-pill${hidden ? " kv-r-bar--hidden" : ""}`} aria-hidden={hidden}>
      <button type="button" className="kv-r-ib" onClick={onTogglePause} aria-label={paused ? "Reanudar" : "Pausar"}>
        {paused ? <Play size={20} /> : <Pause size={20} />}
      </button>
      <button type="button" className="kv-r-ib" onClick={() => onSpeed(clampSpeed(speed - STEP))} aria-label="Más lento"><Minus size={20} /></button>
      <div className="kv-r-pill-speed" title={`${Math.round(speedToPxPerSec(speed))} px/s`}>{speed}</div>
      <button type="button" className="kv-r-ib" onClick={() => onSpeed(clampSpeed(speed + STEP))} aria-label="Más rápido"><Plus size={20} /></button>
      <button type="button" className="kv-r-ib" onClick={onStop} aria-label="Detener desplazamiento"><X size={20} /></button>
    </div>
  );
}
