export function withBase(path: string): string {
  if (!path) return import.meta.env.BASE_URL || '/';
  if (/^https?:\/\//i.test(path)) return path;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (!base) return clean;
  if (clean === base || clean.startsWith(`${base}/`)) return clean;
  return `${base}${clean}`;
}

export function fullUrl(path: string, site?: URL): string {
  const origin = (site?.toString() || 'https://tamil5839.github.io').replace(/\/+$/, '');
  return `${origin}${withBase(path)}`;
}
