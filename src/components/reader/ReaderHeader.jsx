import { ChevronLeft, Bookmark, MessageCircle, EyeOff } from "lucide-react";

export default function ReaderHeader({ title, chapterNumber, bookmarked, onBack, onToggleBookmark, onShowComments, onHide }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2.5 flex-shrink-0" style={{ background: "rgba(20,20,20,0.9)", backdropFilter: "blur(8px)" }}>
      <button onClick={onBack} className="text-white"><ChevronLeft size={22} /></button>
      <div className="flex-1 min-w-0">
        <p className="text-white text-xs font-semibold truncate">{title}</p>
        <p className="text-[10px]" style={{ color: "#999" }}>Cap. {chapterNumber ?? "…"}</p>
      </div>
      <button onClick={onToggleBookmark} className="text-white"><Bookmark size={18} fill={bookmarked ? "#fff" : "none"} /></button>
      <button onClick={onShowComments} className="text-white"><MessageCircle size={18} /></button>
      <button onClick={onHide} className="text-white"><EyeOff size={18} /></button>
    </div>
  );
}
