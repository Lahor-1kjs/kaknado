import { NextResponse } from "next/server";
import { CONSENT_PD_VERSION } from "@/lib/consent";
import { isValidRuPhone, toE164 } from "@/lib/phone";
import { site, type FormatId } from "@/content/site";

export const runtime = "nodejs";

type OrderBody = {
  name?: string;
  phone?: string;
  preferredDate?: string;
  formatId?: string;
  consentPersonalData?: boolean;
  consentMarketing?: boolean;
  consentVersion?: string;
  website?: string; // honeypot
  startedAt?: number; // anti-bot timing
};

const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 5;
const hits = new Map<string, number[]>();

function clientIp(req: Request): string {
  const xf = req.headers.get("x-forwarded-for");
  if (xf) return xf.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (prev.length >= RATE_LIMIT) {
    hits.set(ip, prev);
    return true;
  }
  prev.push(now);
  hits.set(ip, prev);
  return false;
}

function validateName(name: string): string | null {
  const trimmed = name.trim().replace(/\s+/g, " ");
  if (trimmed.length < 2) return "Укажите имя (минимум 2 символа).";
  if (trimmed.length > 80) return "Имя слишком длинное.";
  if (!/^[A-Za-zА-Яа-яЁёІіЇїЄєҐґ\-'\s]+$/u.test(trimmed)) {
    return "Имя может содержать только буквы, пробел, дефис и апостроф.";
  }
  return null;
}

const formatIds = new Set(site.formats.items.map((f) => f.id));

/**
 * Демо-режим, пока не заданы серверные секреты доставки заявок.
 * TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID — опционально после правовой проверки.
 */
function resolveTelegramChatId(): string | undefined {
  return (
    process.env.TELEGRAM_CHAT_ID?.trim() ||
    site.contacts.telegramChatId?.trim() ||
    undefined
  );
}

function isDemoMode(): boolean {
  return !(
    process.env.ORDERS_WEBHOOK_URL?.trim() ||
    (process.env.TELEGRAM_BOT_TOKEN?.trim() && resolveTelegramChatId())
  );
}

type DeliveryOk = { ok: true; channel: "webhook" | "telegram" | "demo" };
type DeliveryFail = { ok: false; error: string };
type DeliveryResult = DeliveryOk | DeliveryFail;

function normalizeTelegramChatId(raw: string): string | number {
  const trimmed = raw.trim();
  // Telegram accepts numeric ids as numbers; usernames stay as @name (channels).
  if (/^-?\d+$/.test(trimmed)) return trimmed;
  return trimmed;
}

async function deliverOrder(
  payload: Record<string, unknown>,
): Promise<DeliveryResult> {
  const webhook = process.env.ORDERS_WEBHOOK_URL?.trim();
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        console.error("[orders] webhook status", res.status);
        return {
          ok: false,
          error:
            "Не удалось доставить заявку на webhook. Проверьте ORDERS_WEBHOOK_URL.",
        };
      }
      return { ok: true, channel: "webhook" };
    } catch (err) {
      console.error(
        "[orders] webhook network",
        err instanceof Error ? err.message : "unknown",
      );
      return {
        ok: false,
        error:
          "Не удалось связаться с webhook. Проверьте ORDERS_WEBHOOK_URL и сеть.",
      };
    }
  }

  // TELEGRAM_CHAT_ID — числовой chat id получателя (после /start боту).
  // Получатель по умолчанию в продукте: site.contacts.telegram (@roitmanvova).
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatIdRaw = resolveTelegramChatId();
  if (token && chatIdRaw) {
    const chatId = normalizeTelegramChatId(chatIdRaw);
    const text = [
      "Новая заявка «Как Надо!»",
      `Организатор: ${site.contacts.telegram}`,
      `Имя: ${payload.name}`,
      `Телефон: ${payload.phone}`,
      payload.preferredDate ? `Дата: ${payload.preferredDate}` : null,
      payload.formatId ? `Формат: ${payload.formatId}` : null,
      `Согласие ПДн: v${payload.consentVersion} @ ${payload.consentAt}`,
      payload.consentMarketing ? "Маркетинг: да" : "Маркетинг: нет",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch(
        `https://api.telegram.org/bot${token}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: chatId, text }),
        },
      );
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        description?: string;
      } | null;
      if (!res.ok || !data?.ok) {
        const desc = data?.description || `HTTP ${res.status}`;
        console.error("[orders] telegram", desc);
        const lower = desc.toLowerCase();
        if (
          lower.includes("chat not found") ||
          lower.includes("forbidden") ||
          lower.includes("bot was blocked") ||
          lower.includes("user is deactivated")
        ) {
          return {
            ok: false,
            error:
              "Telegram не принял сообщение. Напишите вашему боту /start от аккаунта получателя и проверьте, что в TELEGRAM_CHAT_ID указан числовой ID чата (не @username).",
          };
        }
        if (lower.includes("unauthorized") || lower.includes("not found")) {
          return {
            ok: false,
            error:
              "Неверный TELEGRAM_BOT_TOKEN. Проверьте токен в Secrets и сохраните его заново.",
          };
        }
        return {
          ok: false,
          error:
            "Не удалось отправить заявку в Telegram. Проверьте токен бота, chat id и что получатель нажал /start.",
        };
      }
      return { ok: true, channel: "telegram" };
    } catch (err) {
      console.error(
        "[orders] telegram network",
        err instanceof Error ? err.message : "unknown",
      );
      return {
        ok: false,
        error:
          "Сервер не смог связаться с Telegram. Попробуйте ещё раз чуть позже.",
      };
    }
  }

  return { ok: true, channel: "demo" };
}

export async function POST(req: Request) {
  try {
    const ip = clientIp(req);
    if (rateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Слишком много запросов. Попробуйте чуть позже." },
        { status: 429 },
      );
    }

    const body = (await req.json()) as OrderBody;

    // Honeypot: боты часто заполняют скрытое поле
    if (body.website && body.website.trim() !== "") {
      return NextResponse.json({ ok: true, demo: true });
    }

    // Минимальное время заполнения формы (~2с) против мгновенных ботов
    if (
      typeof body.startedAt === "number" &&
      Date.now() - body.startedAt < 1800
    ) {
      return NextResponse.json(
        { ok: false, error: "Подождите секунду и отправьте форму ещё раз." },
        { status: 400 },
      );
    }

    const nameError = validateName(body.name || "");
    if (nameError) {
      return NextResponse.json({ ok: false, error: nameError, field: "name" }, { status: 400 });
    }

    if (!body.phone || !isValidRuPhone(body.phone)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Укажите корректный номер телефона в формате +7 (XXX) XXX-XX-XX.",
          field: "phone",
        },
        { status: 400 },
      );
    }

    if (!body.consentPersonalData) {
      return NextResponse.json(
        {
          ok: false,
          error: "Необходимо согласие на обработку персональных данных.",
          field: "consentPersonalData",
        },
        { status: 400 },
      );
    }

    if (body.consentVersion !== CONSENT_PD_VERSION) {
      return NextResponse.json(
        {
          ok: false,
          error: "Версия согласия устарела. Обновите страницу и подтвердите согласие снова.",
          field: "consentPersonalData",
        },
        { status: 400 },
      );
    }

    let preferredDate: string | undefined;
    if (body.preferredDate && body.preferredDate.trim()) {
      const d = body.preferredDate.trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) {
        return NextResponse.json(
          { ok: false, error: "Некорректная дата.", field: "preferredDate" },
          { status: 400 },
        );
      }
      preferredDate = d;
    }

    let formatId: FormatId | undefined;
    if (body.formatId) {
      if (!formatIds.has(body.formatId as FormatId)) {
        return NextResponse.json(
          { ok: false, error: "Неизвестный формат." },
          { status: 400 },
        );
      }
      formatId = body.formatId as FormatId;
    }

    const demo = isDemoMode();
    const consentAt = new Date().toISOString();
    const payload = {
      name: (body.name || "").trim().replace(/\s+/g, " "),
      phone: toE164(body.phone),
      preferredDate,
      formatId,
      consentPersonalData: true,
      consentMarketing: Boolean(body.consentMarketing),
      consentVersion: CONSENT_PD_VERSION,
      consentAt,
      receivedAt: consentAt,
      demo,
    };

    if (demo) {
      // Не сохраняем ПДн в демо-режиме
      console.info(
        "[orders] demo mode — заявка принята, ПДн не сохранены и не отправлены",
      );
      return NextResponse.json({
        ok: true,
        demo: true,
        message: site.orderForm.demoNotice,
      });
    }

    const delivered = await deliverOrder(payload);
    if (!delivered.ok) {
      return NextResponse.json(
        { ok: false, error: delivered.error },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      demo: false,
      message: site.orderForm.successText,
    });
  } catch (err) {
    console.error("[orders] error", err instanceof Error ? err.message : "unknown");
    return NextResponse.json(
      { ok: false, error: "Не удалось отправить заявку. Попробуйте позже." },
      { status: 500 },
    );
  }
}
