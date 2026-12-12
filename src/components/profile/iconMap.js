import {
  BookOpen, BookOpenCheck, Library, Layers, Crown, Zap, Flame, CalendarCheck, Heart, Gem, CheckCheck,
  Trophy, Compass, Sparkles, Bookmark, ListChecks, Search, Telescope, MessageSquare, Award, Sprout,
  GraduationCap, Shield, Medal, Star, Activity,
} from "lucide-react";

// El backend envía el nombre del icono; aquí se traduce a Lucide (siempre con el color de acento del tema).
export const LOGRO_ICONS = {
  BookOpen, BookOpenCheck, Library, Layers, Crown, Zap, Flame, CalendarCheck, Heart, Gem, CheckCheck,
  Trophy, Compass, Sparkles, Bookmark, ListChecks, Search, Telescope, MessageSquare,
};
export const logroIcon = (name) => LOGRO_ICONS[name] || Trophy;

export const CATEGORY_ICONS = {
  lectura: BookOpen, constancia: Flame, coleccion: Heart, finalizacion: CheckCheck,
  generos: Compass, biblioteca: Bookmark, descubrimiento: Telescope, comunidad: MessageSquare, rango: Medal,
};
export const categoryIcon = (id) => CATEGORY_ICONS[id] || Star;

export const RANK_ICONS = {
  novato: Sprout, lector: BookOpen, asiduo: BookOpenCheck, veterano: Shield,
  erudito: GraduationCap, leyenda: Crown, mitico: Gem, inmortal: Sparkles,
};
export const rankIcon = (id) => RANK_ICONS[id] || Award;

export const FALLBACK_ICON = Activity;
