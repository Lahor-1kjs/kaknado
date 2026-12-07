"use client";

import Link from "next/link";
import { site } from "@/content/site";
import { openCookieSettings } from "@/components/cookies/cookie-banner";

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
                href={`https://t.me/${site.contacts.telegram.replace(/^@/, "")}`}
                className="text-[var(--gold)] hover:underline underline-offset-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                Telegram: {site.contacts.telegram}
              </a>
            )}
          </div>
        </div>
        <nav
          aria-label="Юридическая информация"
          className="flex flex-col gap-2 text-sm text-[var(--milk)]/70"
        >
          <Link
            href={site.legalDocs.privacy}
            className="hover:text-[var(--gold)] transition"
          >
            Политика обработки персональных данных
          </Link>
          <Link
            href={site.legalDocs.consent}
            className="hover:text-[var(--gold)] transition"
          >
            Согласие на обработку персональных данных
          </Link>
          <Link
            href={site.legalDocs.cookies}
            className="hover:text-[var(--gold)] transition"
          >
            Политика использования cookie
          </Link>
          <button
            type="button"
            onClick={() => openCookieSettings()}
            className="text-left hover:text-[var(--gold)] transition"
          >
            Настройки cookie
          </button>
        </nav>
      </div>
    </footer>
  );
}
