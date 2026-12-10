import { site, whatsappLink } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[var(--navy-deep)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl text-[var(--milk)]">
            {site.brand}
          </p>
          <p className="mt-1 text-sm text-[var(--milk)]/55">{site.tagline}</p>
          <p className="mt-3 text-xs text-[var(--milk)]/45">
            {site.season.workRangeText}
          </p>
          <div className="mt-3 flex flex-col gap-1.5 text-sm">
            {site.contacts.phoneDisplay && (
              <a
                href={site.contacts.phoneHref}
                className="text-[var(--gold)] hover:underline underline-offset-2"
              >
                {site.contacts.phoneDisplay}
              </a>
            )}
            {site.contacts.telegram && (
              <a
                href={site.contacts.telegramUrl}
                className="text-[var(--gold)] hover:underline underline-offset-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                Telegram: {site.contacts.telegram}
              </a>
            )}
            <a
              href={whatsappLink()}
              className="text-[var(--gold)] hover:underline underline-offset-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp: {site.contacts.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
