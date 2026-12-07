"use client";

import { site } from "@/content/site";
import {
  CalendarCheck2,
  Sparkles,
  HeartHandshake,
  KeyRound,
} from "lucide-react";

const icons = {
  turnkey: KeyRound,
  personal: HeartHandshake,
  atmosphere: Sparkles,
  booking: CalendarCheck2,
} as const;

export function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="relative section-pad bg-[var(--navy)] overflow-hidden"
    >
      <div className="ornament-snow absolute -right-10 top-10 opacity-30" aria-hidden />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-[var(--milk)] text-balance max-w-xl">
          {site.benefits.title}
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {site.benefits.items.map((item, i) => {
            const Icon = icons[item.id as keyof typeof icons] || Sparkles;
            return (
              <article
                key={item.id}
                className="group rounded-2xl border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] px-5 py-5 transition duration-500 hover:border-[var(--gold)]/35 hover:bg-white/[0.07]"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="flex size-11 items-center justify-center rounded-xl border border-[var(--gold)]/25 bg-[var(--gold)]/10 text-[var(--gold)] transition group-hover:scale-105">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl text-[var(--milk)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--milk)]/70">
                  {item.text}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
