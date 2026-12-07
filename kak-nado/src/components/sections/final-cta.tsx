"use client";

import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { useOrderModal } from "@/components/order/order-context";

export function FinalCtaSection() {
  const { openOrder } = useOrderModal();

  return (
    <section
      id="order"
      className="relative section-pad overflow-hidden bg-[linear-gradient(160deg,#1a0f18_0%,#0b1d36_45%,#122640_100%)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,162,39,0.2),transparent_40%)]" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-[var(--burgundy)]/25 blur-3xl" />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl text-[var(--milk)] text-balance leading-tight">
          {site.finalCta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-[var(--milk)]/75 leading-relaxed">
          {site.finalCta.subtitle}
        </p>
        <Button
          size="lg"
          className="mt-8 min-w-[220px]"
          onClick={() => openOrder()}
        >
          {site.finalCta.button}
        </Button>
        <p className="mt-4 text-sm text-[var(--milk)]/55">{site.finalCta.note}</p>
      </div>
    </section>
  );
}
