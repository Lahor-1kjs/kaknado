import { site, formatPrice } from "@/content/site";
import { buttonClasses } from "@/components/ui/button";
import { Send } from "lucide-react";
import { telegramLink } from "@/content/site";

export function FormatsSection() {
  return (
    <section
      id="formats"
      className="relative section-pad bg-[var(--navy-deep)] overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(122,31,43,0.28),transparent_50%)]" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl text-[var(--milk)] text-balance">
            {site.formats.title}
          </h2>
          <p className="mt-3 text-sm text-[var(--milk)]/60">{site.formats.note}</p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {site.formats.items.map((item) => (
            <article
              key={item.id}
              className={[
                "relative flex flex-col rounded-3xl border px-5 py-6 transition duration-500",
                item.highlighted
                  ? "border-[var(--gold)]/55 bg-[linear-gradient(165deg,rgba(201,162,39,0.16),rgba(11,29,54,0.9))] shadow-[0_20px_50px_-28px_rgba(201,162,39,0.55)]"
                  : "border-white/12 bg-white/[0.04] hover:border-white/25",
              ].join(" ")}
            >
              {item.highlighted && (
                <span className="absolute -top-3 left-5 rounded-full bg-[var(--gold)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--navy-deep)]">
                  Популярный
                </span>
              )}
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-[var(--milk)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--ice)]">{item.duration}</p>
              <p className="mt-4 font-[family-name:var(--font-display)] text-3xl text-[var(--gold)]">
                От {formatPrice(item.priceFrom)}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--milk)]/70">
                {item.description}
              </p>
              <a
                href={telegramLink(`Здравствуйте! Интересует «${item.title}», ${item.duration}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses(item.highlighted ? "primary" : "secondary", "md", "mt-6 w-full")}
              >
                <Send className="h-4 w-4" aria-hidden />
                Написать нам
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
