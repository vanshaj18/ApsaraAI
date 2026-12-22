const FALLBACK_PATH = "/app";

export function safeInternalPath(value: string | null | undefined, fallback = FALLBACK_PATH): string {
  if (!value) return fallback;

  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\") || value.includes("://")) {
    return fallback;
  }

  try {
    const url = new URL(value, window.location.origin);
    if (url.origin !== window.location.origin) return fallback;
    if (url.pathname === "/login" || url.pathname.startsWith("/login/")) return fallback;
    const path = `${url.pathname}${url.search}${url.hash}`;
    if (!path.startsWith("/") || path.startsWith("//")) return fallback;
    return path;
  } catch {
    return fallback;
  }
}
