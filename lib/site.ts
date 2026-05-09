const DEFAULT_SITE_URL = "http://localhost:3000";

function normalizeSiteUrl(url?: string) {
  const value = url?.trim() || DEFAULT_SITE_URL;
  return value.replace(/\/+$/, "");
}

const vercelUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined;

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_BASE_URL || vercelUrl);

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}
