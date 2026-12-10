"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function getParts(targetMs: number, nowMs: number): Parts | null {
  const diff = targetMs - nowMs;
  if (diff <= 0) return null;
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

function subscribeNow(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

function getNow() {
  return Date.now();
}

function getServerNow() {
  return null as number | null;
}

export function NewYearCountdown() {
  const target = new Date(site.season.newYearIso).getTime();
  const now = useSyncExternalStore(subscribeNow, getNow, getServerNow);
  const parts = now === null ? undefined : getParts(target, now);

  if (parts === undefined) {
    return (
      <div
        className="inline-flex flex-col gap-2 rounded-2xl border border-[var(--gold)]/25 bg-black/40 px-4 py-3 backdrop-blur-md"
        aria-hidden
      >
        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--gold)]/90">
          До Нового года осталось
        </p>
        <div className="flex gap-2 sm:gap-3">
          {["дней", "часов", "минут", "секунд"].map((label) => (
            <div key={label} className="min-w-[3.25rem] text-center">
              <div className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl tabular-nums text-[var(--milk)]/40 leading-none">
                --
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-wider text-[var(--milk)]/50">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!parts) {
    return (
      <div className="rounded-2xl border border-[var(--gold)]/30 bg-black/35 px-4 py-3 text-sm text-[var(--milk)]/85 backdrop-blur-sm">
        С Новым годом! Приём заявок на следующий сезон откроем позже.
      </div>
    );
  }

  const cells = [
    { label: "дней", value: parts.days },
    { label: "часов", value: parts.hours },
    { label: "минут", value: parts.minutes },
    { label: "секунд", value: parts.seconds },
  ];

  return (
    <div
      className="inline-flex flex-col gap-2 rounded-2xl border border-[var(--gold)]/25 bg-black/40 px-4 py-3 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
      aria-live="polite"
      aria-label="Сколько осталось до Нового года"
    >
      <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--gold)]/90">
        До Нового года осталось
      </p>
      <div className="flex gap-2 sm:gap-3">
        {cells.map((c) => (
          <div key={c.label} className="min-w-[3.25rem] text-center">
            <div className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl tabular-nums text-[var(--milk)] leading-none">
              {String(c.value).padStart(2, "0")}
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-wider text-[var(--milk)]/50">
              {c.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
