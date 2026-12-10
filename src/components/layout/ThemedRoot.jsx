import { useTheme } from "../../contexts/ThemeContext.js";

export default function ThemedRoot({ children }) {
  const { vars, wallpaperUrl, wallpaperOpacity, density } = useTheme();

  return (
    <div
      style={{ ...vars, background: "var(--bg)", color: "var(--text)", fontFamily: "var(--font-body)", fontSize: "calc(1rem * var(--density-scale))", minHeight: "100vh", position: "relative" }}
      className={`kv-density-${density || "comfortable"}`}
    >
      {wallpaperUrl && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            backgroundImage: `url(${wallpaperUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: wallpaperOpacity,
            zIndex: 0,
            pointerEvents: "none",
          }}
        />
      )}
      <div style={{ position: "relative", zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
}
