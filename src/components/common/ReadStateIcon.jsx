import { CheckCircle2, Circle } from "lucide-react";

// Estado de lectura de un capítulo. Se distingue por forma y relleno, siempre con el color de acento.
export default function ReadStateIcon({ read, size = 20 }) {
  if (read) {
    return (
      <span
        className="inline-flex items-center justify-center rounded-full"
        style={{ background: "var(--accent-bg)", color: "var(--accent)", padding: 2 }}
        role="img"
        aria-label="Leído"
      >
        <CheckCircle2 size={size} strokeWidth={2.2} />
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center rounded-full" style={{ color: "var(--muted)", padding: 2 }} role="img" aria-label="No leído">
      <Circle size={size} strokeWidth={1.8} style={{ opacity: 0.7 }} />
    </span>
  );
}
