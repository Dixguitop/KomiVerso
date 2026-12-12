import { Check, AlertCircle } from "lucide-react";

export default function Toast({ kind = "ok", children }) {
  const Icon = kind === "error" ? AlertCircle : Check;
  return (
    <div className="kv-toast flex items-center gap-2" role="status" aria-live="polite">
      <Icon size={15} style={{ color: "var(--accent)" }} /> <span>{children}</span>
    </div>
  );
}
