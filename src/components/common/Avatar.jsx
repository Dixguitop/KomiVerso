export default function Avatar({ user, className, textClassName = "", fallbackText }) {
  return (
    <div className={`${className} overflow-hidden flex items-center justify-center ${textClassName}`} style={{ background: "var(--surface2)" }}>
      {user?.avatar ? <img src={user.avatar} className="w-full h-full object-cover" /> : fallbackText}
    </div>
  );
}
