// Registro id <-> slug de las obras vistas en esta sesión. Permite construir la URL
// /<slug> aunque la pantalla solo conozca el id (biblioteca, historial...).
const slugById = new Map();
const idBySlug = new Map();
const listeners = new Set();

export function registerSlug(id, slug) {
  if (id == null || !slug) return;
  const key = String(id);
  if (slugById.get(key) === slug) return;
  slugById.set(key, slug);
  idBySlug.set(slug, key);
  listeners.forEach((fn) => fn());
}

export const slugOf = (id) => (id == null ? null : slugById.get(String(id)) || null);
export const idOfSlug = (slug) => idBySlug.get(String(slug).toLowerCase()) || null;

export function subscribeSlugs(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
