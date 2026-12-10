export function paginateNovel(paragraphs, budget) {
  const out = [];
  let cur = [];
  let size = 0;
  for (const p of paragraphs) {
    const len = p.length + 40;
    if (cur.length && size + len > budget) { out.push(cur); cur = []; size = 0; }
    cur.push(p);
    size += len;
  }
  if (cur.length) out.push(cur);
  return out;
}
