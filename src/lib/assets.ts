/** Prefija rutas con BASE_URL de Astro (GitHub Pages). */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL ?? "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const normalized = path.replace(/^\//, "");
  if (!normalized) return normalizedBase;
  return `${normalizedBase}${normalized}`;
}
