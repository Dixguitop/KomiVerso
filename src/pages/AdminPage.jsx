import { useState, useEffect, useCallback, useRef } from "react";
import { RefreshCw, Loader, CheckCircle2, AlertTriangle, BookPlus, Wrench, Clock, Search, ChevronDown } from "lucide-react";
import { useAuth } from "../contexts/AuthContext.js";
import { apiJson, authHeaders } from "../services/api.js";
import { searchManga, clearMangaCaches } from "../services/mangaService.js";
import Btn from "../components/common/Btn.jsx";
import NotFoundPage from "./NotFoundPage.jsx";

const POLL_MS = 2000;
const STATUS_LABEL = {
  running: "En curso", completed: "Completada", completed_with_errors: "Con errores", failed: "Fallida", interrupted: "Interrumpida",
};
const TRIGGER_LABEL = { manual: "Manual", cron: "Automática (Vercel)", "node-cron": "Automática (servidor)" };
const fmt = (d) => (d ? new Date(d).toLocaleString() : "—");

async function adminFetch(path, opts = {}) {
  return apiJson(`/admin${path}`, { ...opts, headers: { ...(await authHeaders()), ...(opts.headers || {}) } });
}

function Stat({ icon: Icon, label, value, tone }) {
  return (
    <div className="rounded-xl p-3" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
      <div className="flex items-center gap-1.5 text-[11px]" style={{ color: "var(--muted)" }}><Icon size={13} />{label}</div>
      <div className="text-2xl font-black mt-1" style={{ color: tone || "var(--text)" }}>{value ?? 0}</div>
    </div>
  );
}

function RunDetails({ run, nav }) {
  const errors = Array.isArray(run.errors) ? run.errors : [];
  const details = Array.isArray(run.details) ? run.details : [];
  if (!errors.length && !details.length) return <p className="text-xs mt-2" style={{ color: "var(--muted)" }}>Sin detalles que mostrar.</p>;
  return (
    <div className="mt-2 space-y-2 text-xs">
      {details.length > 0 && (
        <div>
          <div className="font-semibold mb-1" style={{ color: "var(--text)" }}>Obras con cambios</div>
          {details.map((d, i) => (
            <button key={i} onClick={() => nav("manga", d.id)} className="block w-full text-left py-1 truncate" style={{ color: "var(--muted)" }}>
              <span style={{ color: "var(--accent)" }}>{d.id}</span>
              {d.newChapters ? ` · +${d.newChapters} cap. (${(d.chapters || []).join(", ")})` : ""}
              {d.fields?.length ? ` · ${d.fields.join(", ")}` : ""}
            </button>
          ))}
        </div>
      )}
      {errors.length > 0 && (
        <div>
          <div className="font-semibold mb-1" style={{ color: "#f87171" }}>Errores / obras no actualizadas</div>
          {errors.map((e, i) => <div key={i} className="py-0.5 break-words" style={{ color: "var(--muted)" }}>{e.id || "general"}: {e.error}</div>)}
        </div>
      )}
    </div>
  );
}

export default function AdminPage({ nav, onLoginRequest }) {
  const { user } = useAuth();
  const [access, setAccess] = useState("checking"); // checking | ok | denied
  const [status, setStatus] = useState({ running: null, last: null });
  const [history, setHistory] = useState([]);
  const [open, setOpen] = useState(null);
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);
  const [q, setQ] = useState("");
  const [results, setResults] = useState(null);
  const [singleBusy, setSingleBusy] = useState(null);
  const wasRunning = useRef(false);

  const refresh = useCallback(async () => {
    const [s, h] = await Promise.all([adminFetch("/sync/status"), adminFetch("/sync/history?limit=20")]);
    setStatus(s);
    setHistory(h.runs || []);
    return s;
  }, []);

  useEffect(() => {
    if (!user) { setAccess("denied"); return; }
    let active = true;
    adminFetch("/me")
      .then(() => refresh())
      .then(() => active && setAccess("ok"))
      .catch(() => active && setAccess("denied"));
    return () => { active = false; };
  }, [user, refresh]);

  // Progreso en vivo mientras haya una sincronización activa.
  useEffect(() => {
    if (access !== "ok") return;
    const running = Boolean(status.running);
    if (wasRunning.current && !running) clearMangaCaches(); // datos nuevos: la app los recarga
    wasRunning.current = running;
    if (!running) return;
    const timer = setInterval(() => refresh().catch(() => {}), POLL_MS);
    return () => clearInterval(timer);
  }, [access, status.running, refresh]);

  const startAll = async (mode) => {
    if (mode === "full" && !window.confirm("La revisión completa consulta TODAS las obras y puede tardar bastante. ¿Continuar?")) return;
    setBusy(true); setMessage(null);
    try {
      await adminFetch("/sync/all", { method: "POST", body: JSON.stringify({ mode }) });
      await refresh();
    } catch (e) {
      setMessage({ error: true, text: e.message });
    } finally { setBusy(false); }
  };

  const syncOne = async (m) => {
    setSingleBusy(m.id); setMessage(null);
    try {
      const r = await adminFetch(`/sync/${encodeURIComponent(m.id)}`, { method: "POST" });
      clearMangaCaches();
      const text = r.status === "ok"
        ? `${m.title}: ${r.newChapters} capítulos nuevos${r.fields?.length ? `, cambios en ${r.fields.join(", ")}` : ", sin cambios de metadatos"}.`
        : `${m.title}: ${r.error}`;
      setMessage({ error: r.status !== "ok", text });
      await refresh();
    } catch (e) {
      setMessage({ error: true, text: e.message });
    } finally { setSingleBusy(null); }
  };

  const runSearch = async () => {
    if (!q.trim()) return;
    setResults(null);
    try { setResults((await searchManga({ title: q.trim(), limit: 8 })).list); } catch { setResults([]); }
  };

  if (access === "checking") return <div className="p-6 flex justify-center"><Loader className="animate-spin" /></div>;
  if (access === "denied") {
    // No se revela que existe un panel: sin sesión de admin se muestra una 404 normal.
    return user ? <NotFoundPage nav={nav} /> : (
      <div className="px-6 py-16 text-center">
        <p className="text-sm mb-4" style={{ color: "var(--muted)" }}>Inicia sesión para continuar.</p>
        <Btn onClick={onLoginRequest}>Iniciar sesión</Btn>
      </div>
    );
  }

  const run = status.running;
  const shown = run || status.last;
  const pct = run && run.total ? Math.min(100, Math.round((run.checked / run.total) * 100)) : 0;

  return (
    <div className="px-4 py-5 pb-10 space-y-5 kv-page-enter">
      <div>
        <h1 className="text-xl font-black tracking-tight flex items-center gap-2"><Wrench size={20} style={{ color: "var(--accent)" }} />Administración</h1>
        <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>Última sincronización: {fmt(status.last?.finishedAt || status.last?.startedAt)}</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Btn onClick={() => startAll("smart")} disabled={busy || Boolean(run)}>
          {run ? <Loader size={15} className="animate-spin" /> : <RefreshCw size={15} />} Actualizar todas las obras
        </Btn>
        <Btn variant="outline" onClick={() => startAll("full")} disabled={busy || Boolean(run)}>Revisión completa</Btn>
      </div>
      <p className="text-[11px] -mt-3" style={{ color: "var(--muted)" }}>
        «Actualizar todas» revisa las obras en publicación menos comprobadas (lote configurable). «Revisión completa» consulta el catálogo entero.
      </p>

      {message && (
        <div className="rounded-lg p-3 text-sm" style={{ background: "var(--surface)", border: `1px solid ${message.error ? "#f87171" : "var(--border)"}`, color: "var(--text)" }}>
          {message.text}
        </div>
      )}

      {shown && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs" style={{ color: "var(--muted)" }}>
            <span>{run ? "Sincronizando…" : `Última: ${STATUS_LABEL[shown.status] || shown.status}`}</span>
            <span>{shown.checked}/{shown.total} comprobadas</span>
          </div>
          {run && <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--surface2)" }}><div className="h-full transition-all" style={{ width: `${pct}%`, background: "var(--accent)" }} /></div>}
          <div className="grid grid-cols-2 gap-2">
            <Stat icon={CheckCircle2} label="Obras comprobadas" value={shown.checked} />
            <Stat icon={BookPlus} label="Con capítulos nuevos" value={shown.withNewChapters} tone="var(--accent)" />
            <Stat icon={Wrench} label="Con cambios de metadatos" value={shown.metadataChanged} />
            <Stat icon={AlertTriangle} label="Con error" value={shown.failed} tone={shown.failed ? "#f87171" : undefined} />
          </div>
          {shown.skipped > 0 && <p className="text-[11px]" style={{ color: "var(--muted)" }}>{shown.skipped} obras sin fuente automática (la fuente no las conoce); no se simulan como actualizadas.</p>}
          {!run && <RunDetails run={shown} nav={nav} />}
        </div>
      )}

      <div className="space-y-2">
        <h2 className="text-sm font-bold">Actualizar una obra</h2>
        <div className="flex gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && runSearch()} placeholder="Buscar obra por título…"
            className="flex-1 min-w-0 rounded-lg px-3 py-2 text-sm outline-none" style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)" }} />
          <Btn variant="surface" onClick={runSearch}><Search size={15} /></Btn>
        </div>
        {results && results.length === 0 && <p className="text-xs" style={{ color: "var(--muted)" }}>Sin resultados.</p>}
        {results?.map((m) => (
          <div key={m.id} className="flex items-center gap-2 rounded-lg p-2" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <span className="flex-1 min-w-0 truncate text-sm">{m.title}</span>
            <Btn size="sm" onClick={() => syncOne(m)} disabled={singleBusy === m.id}>
              {singleBusy === m.id ? <Loader size={13} className="animate-spin" /> : <RefreshCw size={13} />} Actualizar
            </Btn>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <h2 className="text-sm font-bold flex items-center gap-1.5"><Clock size={15} />Historial</h2>
        {history.length === 0 && <p className="text-xs" style={{ color: "var(--muted)" }}>Aún no hay sincronizaciones.</p>}
        {history.map((h) => (
          <div key={h.id} className="rounded-lg p-3" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <button className="w-full flex items-center justify-between text-left" onClick={() => setOpen(open === h.id ? null : h.id)}>
              <div className="min-w-0">
                <div className="text-sm font-semibold">{h.scope === "single" ? "Obra individual" : h.mode === "full" ? "Revisión completa" : "Lote inteligente"} · {STATUS_LABEL[h.status] || h.status}</div>
                <div className="text-[11px]" style={{ color: "var(--muted)" }}>
                  {fmt(h.startedAt)} · {TRIGGER_LABEL[h.trigger] || h.trigger} · {h.checked}/{h.total} · +{h.newChapters} cap. · {h.failed} errores
                </div>
              </div>
              <ChevronDown size={16} className={open === h.id ? "rotate-180" : ""} />
            </button>
            {open === h.id && <RunDetails run={h} nav={nav} />}
          </div>
        ))}
      </div>
    </div>
  );
}
