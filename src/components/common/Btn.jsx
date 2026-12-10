const BASE = "inline-flex items-center justify-center gap-1.5 rounded-lg font-medium transition-all active:scale-[0.97] disabled:opacity-50";

const SIZES = {
  sm: "px-2.5 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-base",
};

const VARIANTS = {
  solid: { background: "var(--accent)", color: "#fff" },
  outline: { background: "transparent", color: "var(--text)", border: "1px solid var(--border)" },
  ghost: { background: "transparent", color: "var(--muted)" },
  surface: { background: "var(--surface2)", color: "var(--text)" },
};

export default function Btn({ children, variant = "solid", size = "md", className = "", ...props }) {
  return (
    <button className={`${BASE} ${SIZES[size]} ${className}`} style={VARIANTS[variant]} {...props}>
      {children}
    </button>
  );
}
