"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { site } from "@/content/site";
import {
  acceptAllCookies,
  defaultCookiePrefs,
  readCookiePrefs,
  rejectOptionalCookies,
  saveCookiePrefs,
  type CookiePreferences,
} from "@/lib/consent";
import { Button } from "@/components/ui/button";

type PrefsState = CookiePreferences | null | undefined;

let prefsCache: PrefsState = undefined;
const listeners = new Set<() => void>();

function emitPrefs() {
  prefsCache = readCookiePrefs();
  listeners.forEach((l) => l());
}

function subscribePrefs(cb: () => void) {
  listeners.add(cb);
  const onOpenOrStorage = () => emitPrefs();
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onOpenOrStorage);
    window.addEventListener("kak-nado:cookie-prefs", onOpenOrStorage);
  }
  return () => {
    listeners.delete(cb);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onOpenOrStorage);
      window.removeEventListener("kak-nado:cookie-prefs", onOpenOrStorage);
    }
  };
}

function getPrefsSnapshot(): PrefsState {
  if (prefsCache === undefined) prefsCache = readCookiePrefs();
  return prefsCache;
}

function getServerPrefsSnapshot(): PrefsState {
  return undefined;
}

export function CookieBanner() {
  const prefs = useSyncExternalStore(
    subscribePrefs,
    getPrefsSnapshot,
    getServerPrefsSnapshot,
  );
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [draft, setDraft] = useState({ analytics: false, marketing: false });

  useEffect(() => {
    const onOpen = () => setSettingsOpen(true);
    window.addEventListener("kak-nado:open-cookie-settings", onOpen);
    return () =>
      window.removeEventListener("kak-nado:open-cookie-settings", onOpen);
  }, []);

  if (prefs === undefined) return null;

  const showBanner = prefs === null && !settingsOpen;

  function apply(next: CookiePreferences) {
    prefsCache = next;
    listeners.forEach((l) => l());
    setSettingsOpen(false);
  }

  return (
    <>
      {showBanner && (
        <div className="fixed inset-x-0 bottom-0 z-[70] p-3 sm:p-5 animate-rise-in">
          <div className="mx-auto max-w-3xl rounded-2xl border border-[rgba(201,162,39,0.28)] bg-[rgba(11,29,54,0.94)] backdrop-blur-md px-4 py-4 sm:px-5 shadow-[0_-10px_40px_rgba(0,0,0,0.35)]">
            <p className="text-sm text-[var(--milk)]/85 leading-relaxed">
              Мы используем cookie для корректной работы сайта и улучшения
              пользовательского опыта. Подробнее — в{" "}
              <Link
                href={site.legalDocs.cookies}
                className="text-[var(--gold)] underline underline-offset-2"
              >
                Политике использования cookie
              </Link>
              .
            </p>
            <div className="mt-3 flex flex-col sm:flex-row gap-2">
              <Button
                size="sm"
                className="flex-1"
                onClick={() => apply(acceptAllCookies())}
              >
                Принять
              </Button>
              <Button
                size="sm"
                variant="secondary"
                className="flex-1"
                onClick={() => apply(rejectOptionalCookies())}
              >
                Отклонить необязательные
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="flex-1"
                onClick={() => {
                  setDraft({ analytics: false, marketing: false });
                  setSettingsOpen(true);
                }}
              >
                Настроить
              </Button>
            </div>
          </div>
        </div>
      )}

      {settingsOpen && (
        <div className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <button
            type="button"
            className="absolute inset-0 bg-black/60"
            aria-label="Закрыть настройки cookie"
            onClick={() => setSettingsOpen(false)}
          />
          <div className="relative w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl border border-white/15 bg-[var(--navy-deep)] p-5 shadow-2xl animate-rise-in">
            <h2 className="font-[family-name:var(--font-display)] text-xl text-[var(--milk)]">
              Настройки cookie
            </h2>
            <p className="mt-2 text-sm text-[var(--milk)]/65 leading-relaxed">
              Необязательные категории не активируются до вашего согласия.
              Сейчас аналитика и маркетинговые пиксели на сайте не подключены.
            </p>
            <ul className="mt-4 space-y-3">
              <li className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-[var(--milk)]">
                    Обязательные cookie
                  </span>
                  <span className="text-xs text-[var(--gold)]">Всегда вкл.</span>
                </div>
                <p className="mt-1 text-xs text-[var(--milk)]/55">
                  Нужны для работы сайта, сохранения ваших настроек согласия и
                  защиты формы.
                </p>
              </li>
              <li className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="text-sm font-medium text-[var(--milk)]">
                    Аналитические cookie
                  </span>
                  <input
                    type="checkbox"
                    className="size-4 accent-[var(--gold)]"
                    checked={draft.analytics}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, analytics: e.target.checked }))
                    }
                  />
                </label>
                <p className="mt-1 text-xs text-[var(--milk)]/55">
                  Помогают понимать, как пользуются сайтом. Не загружаются без
                  согласия и без реального инструмента аналитики.
                </p>
              </li>
              <li className="rounded-xl border border-white/10 bg-white/5 px-3 py-3">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="text-sm font-medium text-[var(--milk)]">
                    Маркетинговые cookie
                  </span>
                  <input
                    type="checkbox"
                    className="size-4 accent-[var(--gold)]"
                    checked={draft.marketing}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, marketing: e.target.checked }))
                    }
                  />
                </label>
                <p className="mt-1 text-xs text-[var(--milk)]/55">
                  Для рекламных измерений. Не загружаются без согласия.
                </p>
              </li>
            </ul>
            <div className="mt-4 flex gap-2">
              <Button
                className="flex-1"
                onClick={() =>
                  apply(
                    saveCookiePrefs({
                      analytics: draft.analytics,
                      marketing: draft.marketing,
                    }),
                  )
                }
              >
                Сохранить
              </Button>
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setSettingsOpen(false)}
              >
                Отмена
              </Button>
            </div>
            {prefs === null && (
              <button
                type="button"
                className="mt-3 w-full text-xs text-[var(--milk)]/50 hover:text-[var(--gold)]"
                onClick={() => apply(defaultCookiePrefs())}
              >
                Продолжить только с обязательными
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function openCookieSettings() {
  window.dispatchEvent(new Event("kak-nado:open-cookie-settings"));
}
