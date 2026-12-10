import { site } from "@/content/site";

export function StepsSection() {
  return (
    <section id="how" className="relative section-pad bg-[var(--navy)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-[var(--milk)] text-balance max-w-xl">
          {site.steps.title}
        </h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-3">
          {site.steps.items.map((step) => (
            <li key={step.n} className="relative">
              <div className="flex items-baseline gap-3">
                <span className="font-[family-name:var(--font-display)] text-5xl text-[var(--gold)]/90 leading-none">
                  {step.n}
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-[var(--gold)]/50 to-transparent" />
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl text-[var(--milk)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--milk)]/70">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
