import { BookOpen, Clock, CalendarClock, CheckCheck, PauseCircle, Ban } from "lucide-react";

// Listas de estado con su etiqueta y su icono. Las claves coinciden con STATUS_LISTS / el backend.
export const LIST_OPTIONS = [
  { key: "leyendo", label: "Leyendo", Icon: BookOpen },
  { key: "pendientes", label: "Pendiente", Icon: Clock },
  { key: "planeados", label: "Planeado", Icon: CalendarClock },
  { key: "completados", label: "Completado", Icon: CheckCheck },
  { key: "pausados", label: "En pausa", Icon: PauseCircle },
  { key: "abandonados", label: "Dropeado", Icon: Ban },
];

export const LIST_LABEL = Object.fromEntries(LIST_OPTIONS.map(o => [o.key, o.label]));
