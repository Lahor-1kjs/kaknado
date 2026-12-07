import { site } from "@/content/site";

export type CookieCategory = "necessary" | "analytics" | "marketing";

export type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
  version: string;
};

const COOKIE_KEY = "kak-nado-cookie-prefs";
const COOKIE_VERSION = site.operator.cookiePolicyVersion;

export const CONSENT_PD_VERSION = site.operator.consentVersion;

export function defaultCookiePrefs(): CookiePreferences {
  return {
    necessary: true,
    analytics: false,
    marketing: false,
    updatedAt: new Date().toISOString(),
    version: COOKIE_VERSION,
  };
}

export function readCookiePrefs(): CookiePreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(COOKIE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CookiePreferences;
    if (parsed.version !== COOKIE_VERSION) return null;
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      updatedAt: parsed.updatedAt,
      version: parsed.version,
    };
  } catch {
    return null;
  }
}

export function saveCookiePrefs(
  prefs: Omit<CookiePreferences, "necessary" | "updatedAt" | "version"> & {
    analytics: boolean;
    marketing: boolean;
  },
): CookiePreferences {
  const next: CookiePreferences = {
    necessary: true,
    analytics: prefs.analytics,
    marketing: prefs.marketing,
    updatedAt: new Date().toISOString(),
    version: COOKIE_VERSION,
  };
  localStorage.setItem(COOKIE_KEY, JSON.stringify(next));
  window.dispatchEvent(new CustomEvent("kak-nado:cookie-prefs", { detail: next }));
  return next;
}

export function acceptAllCookies(): CookiePreferences {
  return saveCookiePrefs({ analytics: true, marketing: true });
}

export function rejectOptionalCookies(): CookiePreferences {
  return saveCookiePrefs({ analytics: false, marketing: false });
}

/** Аналитика/маркетинг не загружаются, пока нет согласия и реальных скриптов */
export function canLoadAnalytics(prefs: CookiePreferences | null): boolean {
  return Boolean(prefs?.analytics);
}

export function canLoadMarketing(prefs: CookiePreferences | null): boolean {
  return Boolean(prefs?.marketing);
}
