import Link from "next/link";
import { site } from "@/content/site";

export function LegalShell({
  title,
  version,
  children,
}: {
  title: string;
  version: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--navy-deep)] text-[var(--milk)]">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Link
          href="/"
          className="text-sm text-[var(--gold)] hover:underline underline-offset-2"
        >
          ← На главную
        </Link>
        <p className="mt-6 font-[family-name:var(--font-display)] text-2xl">
          {site.brand}
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl leading-tight">
          {title}
        </h1>
        <p className="mt-2 text-xs text-[var(--milk)]/50">
          Версия документа: {version}. Черновик-шаблон — не заполненные поля
          отмечены плейсхолдерами в квадратных скобках.
        </p>
        <div className="prose-legal mt-8 space-y-5 text-sm leading-relaxed text-[var(--milk)]/80">
          {children}
        </div>
        <p className="mt-10 rounded-2xl border border-[var(--gold)]/30 bg-[var(--gold)]/10 px-4 py-3 text-xs text-[var(--milk)]/80">
          Важно: этот документ является шаблоном. Пока реквизиты оператора,
          инфраструктура хранения и процессы обработки не заполнены и не
          проверены юристом, сайт не следует считать полностью соответствующим
          требованиям законодательства РФ о персональных данных.
        </p>
      </div>
    </div>
  );
}

export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <mark className="rounded bg-[var(--burgundy)]/35 px-1 text-[var(--milk)] not-italic">
      {children}
    </mark>
  );
}
