export type Session = {
  authenticated: true;
};

function apiBase(): string {
  return (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");
}

export function loginUrl(redirect: string, hint: "login" | "signup" = "login"): string {
  const params = new URLSearchParams({
    screen_hint: hint,
    redirect,
  });
  return `${apiBase()}/auth/login?${params.toString()}`;
}

export async function readSession(): Promise<Session | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 4000);

  try {
    const response = await fetch(`${apiBase()}/auth/session`, {
      method: "GET",
      credentials: "include",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });

    if (!response.ok) return null;

    const body: unknown = await response.json();
    if (!body || typeof body !== "object") return null;
    return { authenticated: true };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}
