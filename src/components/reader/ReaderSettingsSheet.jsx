import { useEffect, useRef, useState } from "react";
import {
  X, ChevronUp, ChevronDown, Minus, Plus, RotateCcw, Play, Pause, Moon, Sun, Coffee,
  ArrowUp, ArrowDown, EyeOff, BookOpen, Gauge, Monitor, Navigation,
} from "lucide-react";
import { SPEED_MIN, SPEED_MAX, clampSpeed, speedToPxPerSec } from "../../utils/autoScroll.js";

const CLOSE_ANIMATION_MS = 260;
const DRAG_THRESHOLD_PX = 40;
const TAP_SLOP_PX = 8;

function Section({ icon, title, children }) {
  return (
    <section className="kv-r-sec">
      <h4 className="kv-r-sec-title">{icon}<span>{title}</span></h4>
      <div className="kv-r-card">{children}</div>
    </section>
  );
}

function Item({ label, desc, right, children }) {
  return (
    <div className="kv-r-item">
      <div className="kv-r-item-head">
        <div className="kv-r-item-text">
          <span className="kv-r-item-label">{label}</span>
          {desc && <span className="kv-r-item-desc">{desc}</span>}
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

function Segmented({ value, options, onChange }) {
  return (
    <div className="kv-r-seg" role="group">
      {options.map(o => (
        <button key={o.value} type="button" aria-pressed={value === o.value} data-on={value === o.value} onClick={() => onChange(o.value)}>
          {o.icon}{o.label}
        </button>
      ))}
    </div>
  );
}

function Switch({ label, desc, checked, disabled, onChange }) {
  return (
    <button type="button" role="switch" aria-checked={checked} disabled={disabled} className="kv-r-item kv-r-switchrow" onClick={() => onChange(!checked)}>
      <div className="kv-r-item-text">
        <span className="kv-r-item-label">{label}</span>
        {desc && <span className="kv-r-item-desc">{desc}</span>}
      </div>
      <span className="kv-r-switch" data-on={checked}><span /></span>
    </button>
  );
}

function SliderRow({ label, desc, value, min, max, step, display, onChange, onReset }) {
  const stepBy = (dir) => onChange(Math.min(max, Math.max(min, Math.round((value + dir * step) * 100) / 100)));
  return (
    <Item label={label} desc={desc} right={<span className="kv-r-value">{display}</span>}>
      <div className="kv-r-slider-row">
        <button type="button" className="kv-r-ib kv-r-ib--soft" onClick={() => stepBy(-1)} aria-label={`Reducir ${label}`}><Minus size={18} /></button>
        <input className="kv-r-slider" type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(+e.target.value)} aria-label={label} />
        <button type="button" className="kv-r-ib kv-r-ib--soft" onClick={() => stepBy(1)} aria-label={`Aumentar ${label}`}><Plus size={18} /></button>
        {onReset && <button type="button" className="kv-r-ib kv-r-ib--soft" onClick={onReset} aria-label="Restablecer"><RotateCcw size={18} /></button>}
      </div>
    </Item>
  );
}

function ActionButton({ icon, label, onClick }) {
  return <button type="button" className="kv-r-action" onClick={onClick}>{icon}<span>{label}</span></button>;
}

export default function ReaderSettingsSheet({
  open, onClose, settings: s, isNovel, autoPaused, onAutoToggle, onAutoPause, onGoStart, onGoEnd, onImmersive,
}) {
  const [mounted, setMounted] = useState(open);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const drag = useRef(null);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const id = requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
      return () => cancelAnimationFrame(id);
    }
    setVisible(false);
    const t = setTimeout(() => { setMounted(false); setExpanded(false); }, CLOSE_ANIMATION_MS);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!mounted) return null;

  const onHandleDown = (e) => {
    drag.current = { y: e.clientY };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onHandleUp = (e) => {
    if (!drag.current) return;
    const dy = e.clientY - drag.current.y;
    drag.current = null;
    if (Math.abs(dy) <= TAP_SLOP_PX) setExpanded(v => !v);
    else if (dy < -DRAG_THRESHOLD_PX) setExpanded(true);
    else if (dy > DRAG_THRESHOLD_PX) { if (expanded) setExpanded(false); else onClose(); }
  };

  const theme = s.dark ? "dark" : s.sepia ? "sepia" : "light";
  const verticalOnly = s.mode !== "vertical";

  return (
    <>
      <div className={`kv-r-backdrop${visible ? " kv-r-backdrop--in" : ""}`} onClick={onClose} />
      <div className={`kv-r-sheet${visible ? " kv-r-sheet--in" : ""}${expanded ? " kv-r-sheet--full" : ""}`} role="dialog" aria-modal="true" aria-label="Ajustes del lector">
        <div className="kv-r-sheet-top">
          <div className="kv-r-handle" onPointerDown={onHandleDown} onPointerUp={onHandleUp} onPointerCancel={() => { drag.current = null; }} role="button" aria-label={expanded ? "Contraer" : "Expandir"} tabIndex={0} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") setExpanded(v => !v); }}>
            <span />
          </div>
          <div className="kv-r-sheet-head">
            <h3>Ajustes del lector</h3>
            <button type="button" className="kv-r-ib kv-r-ib--soft" onClick={() => setExpanded(v => !v)} aria-label={expanded ? "Contraer" : "Expandir"}>{expanded ? <ChevronDown size={20} /> : <ChevronUp size={20} />}</button>
            <button type="button" className="kv-r-ib kv-r-ib--soft" onClick={onClose} aria-label="Cerrar"><X size={20} /></button>
          </div>
        </div>

        <div className="kv-r-sheet-body">
          <Section icon={<BookOpen size={15} />} title="Lectura">
            <Item label="Modo de lectura" desc="Desplazamiento continuo o página a página">
              <Segmented value={s.mode} onChange={s.setMode} options={[{ value: "vertical", label: "Vertical" }, { value: "paged", label: "Página" }]} />
            </Item>
            <Item label="Dirección" desc="Sentido al pasar páginas en modo Página">
              <Segmented value={s.direction} onChange={s.setDirection} options={[{ value: "ltr", label: "Izq → Der" }, { value: "rtl", label: "Der → Izq" }]} />
            </Item>
            <Item label="Ajuste" desc={isNovel ? "Ancho del texto" : "Cómo se adapta la imagen a la pantalla"}>
              <Segmented value={s.fit} onChange={s.setFit} options={isNovel
                ? [{ value: "width", label: "Columna" }, { value: "height", label: "Ancho" }]
                : [{ value: "width", label: "Ancho" }, { value: "height", label: "Alto" }]} />
            </Item>
            <SliderRow
              label={isNovel ? "Tamaño del texto" : "Zoom"} desc={isNovel ? "Cambia el tamaño de la letra" : "Amplía o reduce las páginas"}
              value={s.zoom} min={0.5} max={2.5} step={0.1} display={`${Math.round(s.zoom * 100)}%`}
              onChange={s.setZoom} onReset={() => s.setZoom(1)}
            />
            {isNovel ? (
              <Item label="Tipo de letra" desc="Fuente del texto de la novela">
                <Segmented value={s.serif ? "serif" : "sans"} onChange={v => s.setSerif(v === "serif")} options={[{ value: "serif", label: "Serif" }, { value: "sans", label: "Sans" }]} />
              </Item>
            ) : (
              <Item label="Calidad de imagen" desc="Ahorro usa menos datos">
                <Segmented value={s.quality} onChange={s.setQuality} options={[{ value: "full", label: "Alta" }, { value: "saver", label: "Ahorro" }]} />
              </Item>
            )}
          </Section>

          <Section icon={<Sun size={15} />} title="Visualización">
            <Item label="Tema del lector" desc="Fondo y color del texto">
              <Segmented value={theme} onChange={s.setTheme} options={[
                { value: "light", label: "Claro", icon: <Sun size={16} /> },
                { value: "dark", label: "Oscuro", icon: <Moon size={16} /> },
                { value: "sepia", label: "Sepia", icon: <Coffee size={16} /> },
              ]} />
            </Item>
          </Section>

          <Section icon={<Gauge size={15} />} title="Desplazamiento automático">
            <Switch label="Desplazamiento automático" desc={verticalOnly ? "Disponible en modo Vertical" : "Avanza solo mientras lees"} checked={s.autoScroll && !verticalOnly} disabled={verticalOnly} onChange={onAutoToggle} />
            {s.autoScroll && !verticalOnly && (
              <Item label="Estado" right={<span className="kv-r-value">{autoPaused ? "En pausa" : "Activo"}</span>}>
                <ActionButton icon={autoPaused ? <Play size={18} /> : <Pause size={18} />} label={autoPaused ? "Reanudar" : "Pausar"} onClick={onAutoPause} />
              </Item>
            )}
            <SliderRow
              label="Velocidad" desc={`Aproximadamente ${Math.round(speedToPxPerSec(s.scrollSpeed))} px por segundo`}
              value={clampSpeed(s.scrollSpeed)} min={SPEED_MIN} max={SPEED_MAX} step={1} display={String(clampSpeed(s.scrollSpeed))}
              onChange={s.setScrollSpeed}
            />
          </Section>

          <Section icon={<Monitor size={15} />} title="Pantalla">
            {s.fullscreenSupported && (
              <Switch label="Pantalla completa" desc="Oculta la barra del navegador" checked={s.fullscreen} onChange={s.setFullscreen} />
            )}
            <Item label="Modo inmersivo" desc="Oculta los controles. Toca la pantalla para volver a mostrarlos.">
              <ActionButton icon={<EyeOff size={18} />} label="Ocultar controles" onClick={onImmersive} />
            </Item>
          </Section>

          <Section icon={<Navigation size={15} />} title="Navegación">
            <Item label="Ir a" desc="Atajos de teclado: ← → · f pantalla · h ocultar · d oscuro">
              <div className="kv-r-seg">
                <ActionButton icon={<ArrowUp size={18} />} label="Inicio" onClick={onGoStart} />
                <ActionButton icon={<ArrowDown size={18} />} label="Final" onClick={onGoEnd} />
              </div>
            </Item>
          </Section>
        </div>
      </div>
    </>
  );
}
