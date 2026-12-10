export const XP_PER_CHAPTER = 15;
export const LEVEL_THRESHOLDS = (() => {
  const t = [0];
  for (let i = 1; i <= 50; i++) t.push(Math.floor(t[i - 1] + 40 + i * 18));
  return t;
})();

export const RANKS = [
  { minLevel: 1, id: "novato", label: "Novato", icon: "·" },
  { minLevel: 5, id: "lector", label: "Lector", icon: "·" },
  { minLevel: 10, id: "asiduo", label: "Lector asiduo", icon: "·" },
  { minLevel: 15, id: "veterano", label: "Veterano", icon: "★" },
  { minLevel: 20, id: "erudito", label: "Erudito", icon: "·" },
  { minLevel: 30, id: "leyenda", label: "Leyenda", icon: "◆" },
  { minLevel: 40, id: "mitico", label: "Mítico", icon: "◇" },
  { minLevel: 50, id: "inmortal", label: "Inmortal", icon: "▲" },
];

export const TITLE_DEFS = [
  { id: "primer_paso", label: "Primer paso", minChapters: 1 },
  { id: "constante", label: "Lector constante", minChapters: 25 },
  { id: "devorador", label: "Devorador de historias", minChapters: 100 },
  { id: "biblioteca", label: "Biblioteca ambulante", minChapters: 250 },
  { id: "archivero", label: "Archivero", minChapters: 500 },
  { id: "rango_lector", label: "Rango: Lector", minLevel: 5 },
  { id: "rango_asiduo", label: "Rango: Asiduo", minLevel: 10 },
  { id: "rango_veterano", label: "Rango: Veterano", minLevel: 15 },
  { id: "rango_erudito", label: "Rango: Erudito", minLevel: 20 },
  { id: "rango_leyenda", label: "Rango: Leyenda", minLevel: 30 },
  { id: "rango_mitico", label: "Rango: Mítico", minLevel: 40 },
  { id: "rango_inmortal", label: "Rango: Inmortal", minLevel: 50 },
];
