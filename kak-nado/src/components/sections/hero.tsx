"use client";

import Image from "next/image";
import { site, formatPrice } from "@/content/site";
import { Button } from "@/components/ui/button";
import { useOrderModal } from "@/components/order/order-context";
import { NewYearCountdown } from "./countdown";

export function HeroSection() {
  const { openOrder } = useOrderModal();

  return (
    <header className="relative isolate min-h-[100svh] overflow-hidden">
      <Image
        src="/images/hero.webp"
        alt="Дед Мороз и Снегурочка с ребёнком в уютной праздничной гостиной"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_30%] scale-105 animate-slow-zoom"
      />
      <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(8,18,36,0.92)_0%,rgba(8,18,36,0.72)_42%,rgba(8,18,36,0.35)_68%,rgba(26,10,16,0.55)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,162,39,0.18),transparent_45%)]" />
      <div className="frost-edge pointer-events-none absolute inset-x-0 top-0 h-24 opacity-60" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col px-4 pb-10 pt-5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 animate-fade-in">
          <div>
            <p className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl tracking-tight text-[var(--milk)] drop-shadow-[0_2px_18px_rgba(0,0,0,0.45)]">
              {site.brand}
            </p>
            <p className="mt-1 text-xs sm:text-sm uppercase tracking-[0.18em] text-[var(--gold)]/90">
              {site.tagline}
            </p>
          </div>
          <span className="hidden sm:inline-flex rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-xs text-[var(--milk)]/85 backdrop-blur-sm">
            {site.season.workRangeText}
          </span>
        </div>

        <div className="mt-auto max-w-xl pb-6 pt-16 sm:pt-24 animate-rise-in">
          <span className="mb-4 inline-flex sm:hidden rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-xs text-[var(--milk)]/85 backdrop-blur-sm">
            {site.season.workRangeText}
          </span>
          <h1 className="font-[family-name:var(--font-display)] text-[2.15rem] leading-[1.08] sm:text-5xl lg:text-[3.35rem] text-[var(--milk)] text-balance">
            {site.hero.title}
          </h1>
          <p className="mt-4 max-w-md text-base sm:text-lg text-[var(--milk)]/80 leading-relaxed">
            {site.hero.subtitle}
          </p>

          <div className="mt-6">
            <NewYearCountdown />
          </div>

          <div className="mt-6 flex flex-wrap items-end gap-x-4 gap-y-2">
            <p className="font-[family-name:var(--font-display)] text-4xl text-[var(--gold)]">
              От {formatPrice(site.hero.priceFrom)}
            </p>
            <p className="pb-1 text-sm text-[var(--milk)]/65 max-w-xs">
              {site.hero.priceNote}
            </p>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <Button size="lg" onClick={() => openOrder()} className="sm:min-w-[200px]">
              {site.hero.primaryCta}
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="sm:min-w-[200px]"
              onClick={() => {
                document
                  .querySelector(site.hero.secondaryHref)
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {site.hero.secondaryCta}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
