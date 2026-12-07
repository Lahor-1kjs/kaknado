"use client";

import { useEffect, useId, useRef, useState } from "react";
import { site, formatPrice } from "@/content/site";
import { CONSENT_PD_VERSION } from "@/lib/consent";
import { formatRuPhoneMask, isValidRuPhone } from "@/lib/phone";
import { Button } from "@/components/ui/button";
import { useOrderModal } from "./order-context";
import { X } from "lucide-react";
import Link from "next/link";
import type { FormatId } from "@/content/site";

type FormState = {
  name: string;
  phone: string;
  preferredDate: string;
  consentPersonalData: boolean;
  consentMarketing: boolean;
  website: string;
};

const initial: FormState = {
  name: "",
  phone: "",
  preferredDate: "",
  consentPersonalData: false,
  consentMarketing: false,
  website: "",
};

export function OrderModal() {
  const { open, closeOrder, selectedFormat } = useOrderModal();
  if (!open) return null;
  return (
    <OrderModalContent
      key={selectedFormat || "default"}
      selectedFormat={selectedFormat}
      onClose={closeOrder}
    />
  );
}

function OrderModalContent({
  selectedFormat,
  onClose,
}: {
  selectedFormat?: FormatId;
  onClose: () => void;
}) {
  const titleId = useId();
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const startedAt = useRef<number | null>(null);
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {},
  );
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [demo, setDemo] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const formatMeta = site.formats.items.find((f) => f.id === selectedFormat);

  useEffect(() => {
    startedAt.current = Date.now();
    const t = window.setTimeout(() => firstFieldRef.current?.focus(), 50);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    const name = form.name.trim();
    if (name.length < 2) next.name = "Укажите имя (минимум 2 символа).";
    else if (!/^[A-Za-zА-Яа-яЁё\-'\s]+$/u.test(name))
      next.name = "Используйте только буквы, пробел, дефис или апостроф.";

    if (!isValidRuPhone(form.phone))
      next.phone = "Введите номер в формате +7 (XXX) XXX-XX-XX.";

    if (!form.consentPersonalData)
      next.consentPersonalData =
        "Чтобы отправить заявку, подтвердите согласие на обработку персональных данных.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone,
          preferredDate: form.preferredDate || undefined,
          formatId: selectedFormat,
          consentPersonalData: form.consentPersonalData,
          consentMarketing: form.consentMarketing,
          consentVersion: CONSENT_PD_VERSION,
          website: form.website,
          startedAt: startedAt.current ?? undefined,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        demo?: boolean;
        error?: string;
        field?: string;
        message?: string;
      };
      if (!res.ok || !data.ok) {
        if (data.field) {
          setErrors((prev) => ({
            ...prev,
            [data.field as keyof FormState]: data.error || "Ошибка",
          }));
        }
        setServerError(data.error || "Не удалось отправить заявку.");
        return;
      }
      setDemo(Boolean(data.demo));
      setDone(true);
    } catch {
      setServerError("Сеть недоступна. Проверьте соединение и попробуйте снова.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <button
        type="button"
        className="absolute inset-0 bg-[rgba(5,12,24,0.72)] backdrop-blur-sm animate-fade-in"
        aria-label="Закрыть"
        onClick={onClose}
      />
      <div className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-[rgba(201,162,39,0.25)] bg-[linear-gradient(165deg,#122640_0%,#0b1d36_55%,#1a0f18_100%)] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] animate-rise-in">
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent opacity-70" />
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 pt-5 pb-3 bg-[linear-gradient(180deg,rgba(11,29,54,0.96),rgba(11,29,54,0.75),transparent)]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--gold)]/90">
              {site.brand}
            </p>
            <h2
              id={titleId}
              className="font-[family-name:var(--font-display)] text-2xl text-[var(--milk)] leading-tight"
            >
              {done ? site.orderForm.successTitle : site.orderForm.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[var(--milk)]/70 hover:text-[var(--gold)] hover:bg-white/5 transition"
            aria-label="Закрыть окно"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="px-5 pb-6 pt-1">
          {done ? (
            <div className="space-y-5 py-4 text-center animate-fade-in">
              <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-[var(--gold)]/40 bg-[var(--gold)]/10 text-3xl text-[var(--gold)]">
                ✓
              </div>
              <p className="text-[var(--milk)]/85 text-lg leading-relaxed">
                {site.orderForm.successText}
              </p>
              {demo && (
                <p className="rounded-2xl border border-[var(--ice)]/30 bg-[var(--ice)]/10 px-4 py-3 text-sm text-[var(--ice)] text-left">
                  {site.orderForm.demoNotice}
                </p>
              )}
              <Button className="w-full" onClick={onClose}>
                Хорошо
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4" noValidate>
              <p className="text-[var(--milk)]/70 text-sm leading-relaxed">
                {site.orderForm.subtitle}
              </p>
              {formatMeta && (
                <p className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[var(--milk)]/90">
                  Выбранный формат:{" "}
                  <span className="text-[var(--gold)] font-medium">
                    {formatMeta.title} · {formatMeta.duration} · от{" "}
                    {formatPrice(formatMeta.priceFrom)}
                  </span>
                </p>
              )}

              <Field label="Имя" error={errors.name} htmlFor="order-name">
                <input
                  ref={firstFieldRef}
                  id="order-name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  className={inputClass(Boolean(errors.name))}
                  placeholder="Как к вам обращаться"
                />
              </Field>

              <Field label="Телефон" error={errors.phone} htmlFor="order-phone">
                <input
                  id="order-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      phone: formatRuPhoneMask(e.target.value),
                    }))
                  }
                  onFocus={() => {
                    if (!form.phone) setForm((f) => ({ ...f, phone: "+7" }));
                  }}
                  className={inputClass(Boolean(errors.phone))}
                  placeholder="+7 (___) ___-__-__"
                />
              </Field>

              <Field
                label="Желаемая дата (необязательно)"
                error={errors.preferredDate}
                htmlFor="order-date"
              >
                <input
                  id="order-date"
                  name="preferredDate"
                  type="date"
                  min="2026-12-15"
                  max="2027-01-02"
                  value={form.preferredDate}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, preferredDate: e.target.value }))
                  }
                  className={inputClass(Boolean(errors.preferredDate))}
                />
              </Field>

              <div
                style={{
                  position: "absolute",
                  left: "-10000px",
                  top: "auto",
                  width: 1,
                  height: 1,
                  overflow: "hidden",
                }}
                aria-hidden="true"
              >
                <label htmlFor="order-website">Сайт</label>
                <input
                  id="order-website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, website: e.target.value }))
                  }
                />
              </div>

              <label className="flex gap-3 items-start rounded-2xl border border-white/10 bg-black/20 px-3 py-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 size-4 accent-[var(--gold)]"
                  checked={form.consentPersonalData}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      consentPersonalData: e.target.checked,
                    }))
                  }
                />
                <span className="text-xs leading-relaxed text-[var(--milk)]/80">
                  Я даю согласие на обработку моих персональных данных в
                  соответствии с{" "}
                  <Link
                    href={site.legalDocs.consent}
                    className="text-[var(--gold)] underline underline-offset-2"
                    target="_blank"
                  >
                    Согласием на обработку персональных данных
                  </Link>{" "}
                  и ознакомился(ась) с{" "}
                  <Link
                    href={site.legalDocs.privacy}
                    className="text-[var(--gold)] underline underline-offset-2"
                    target="_blank"
                  >
                    Политикой обработки персональных данных
                  </Link>
                  .
                </span>
              </label>
              {errors.consentPersonalData && (
                <p className="text-sm text-[#ffb4b4]" role="alert">
                  {errors.consentPersonalData}
                </p>
              )}

              <label className="flex gap-3 items-start px-1 cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-1 size-4 accent-[var(--gold)]"
                  checked={form.consentMarketing}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      consentMarketing: e.target.checked,
                    }))
                  }
                />
                <span className="text-xs leading-relaxed text-[var(--milk)]/55">
                  Добровольно соглашаюсь получать информационные и рекламные
                  сообщения о услугах «{site.brand}» (необязательно). Можно
                  отозвать в любой момент.
                </span>
              </label>

              {serverError && (
                <p
                  className="rounded-xl border border-[#ff8a8a]/40 bg-[#5a1a1a]/40 px-3 py-2 text-sm text-[#ffd0d0]"
                  role="alert"
                >
                  {serverError}
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={submitting}
              >
                {submitting ? "Отправляем…" : "Отправить заявку"}
              </Button>
              <p className="text-[11px] text-center text-[var(--milk)]/45">
                Данные передаются по HTTPS. Версия согласия:{" "}
                {CONSENT_PD_VERSION}.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="text-sm text-[var(--milk)]/85">
        {label}
      </label>
      {children}
      {error && (
        <p className="text-sm text-[#ffb4b4]" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return [
    "w-full rounded-xl border bg-black/25 px-4 py-3 text-[var(--milk)] placeholder:text-[var(--milk)]/35 outline-none transition focus:ring-2 focus:ring-[var(--gold)]/60",
    hasError
      ? "border-[#ff8a8a]/60"
      : "border-white/15 hover:border-white/30",
  ].join(" ");
}
