export async function readStorage(key, shared = false) {
  try {
    const result = await window.storage.get(key, shared);
    return result ? JSON.parse(result.value) : null;
  } catch {
    return null;
  }
}

export async function writeStorage(key, value, shared = false) {
  try {
    return await window.storage.set(key, JSON.stringify(value), shared);
  } catch (err) {
    console.error(`writeStorage("${key}") falló:`, err);
    return null;
  }
}
