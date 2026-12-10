/**
 * Единая точка редактирования текстов, цен и контактов.
 * Заявки не собираются на сайте: клиент пишет напрямую в Telegram или WhatsApp.
 */

export const site = {
  brand: "Как Надо!",
  tagline: "Новогодние поздравления на дом",
  season: {
    startLabel: "15 декабря",
    endLabel: "2 января",
    workRangeText: "Работаем с 15 декабря по 2 января",
    /** Реальная дата Нового года для таймера (не «фейковый» дефицит) */
    newYearIso: "2027-01-01T00:00:00+03:00",
  },
  hero: {
    title: "Настоящее новогоднее чудо прямо у вас дома!",
    subtitle:
      "Дед Мороз и Снегурочка приедут к вам, поздравят ребёнка и создадут атмосферу настоящего праздника.",
    priceFrom: 4500,
    priceNote: "Подберём формат поздравления под ваш праздник.",
    primaryCta: "Написать нам",
    secondaryCta: "Посмотреть стоимость",
    secondaryHref: "#formats",
  },
  benefits: {
    title: "Праздник без лишней суеты",
    items: [
      {
        id: "turnkey",
        title: "Всё под ключ",
        text: "Организуем поздравление и согласуем детали заранее.",
      },
      {
        id: "personal",
        title: "Индивидуальный подход",
        text: "Учитываем возраст ребёнка и ваши пожелания.",
      },
      {
        id: "atmosphere",
        title: "Настоящая праздничная атмосфера",
        text: "Игры, загадки, поздравления и яркие эмоции.",
      },
      {
        id: "booking",
        title: "Удобное бронирование",
        text: "Напишите нам в Telegram или WhatsApp — быстро согласуем детали.",
      },
    ],
  },
  formats: {
    title: "Выберите свой формат праздника",
    note: "Подарок готовит заказчик — исполнители его не предоставляют.",
    items: [
      {
        id: "dm-15",
        title: "Дед Мороз",
        duration: "15 минут",
        priceFrom: 4500,
        description:
          "Короткое тёплое поздравление: стихи, пожелания и праздничное настроение для ребёнка.",
        highlighted: false,
      },
      {
        id: "dm-sg-15",
        title: "Дед Мороз + Снегурочка",
        duration: "15 минут",
        priceFrom: 6000,
        description:
          "Дуэт героев: поздравление вдвоём, лёгкие игры и фото на память в вашей атмосфере.",
        highlighted: false,
      },
      {
        id: "dm-sg-30",
        title: "Дед Мороз + Снегурочка",
        duration: "30 минут",
        priceFrom: 7500,
        description:
          "Развёрнутая программа: больше времени на игры, загадки и эмоции всей семьи.",
        highlighted: true,
      },
    ],
  },
  steps: {
    title: "Всего 3 шага до новогоднего чуда",
    items: [
      {
        n: 1,
        title: "Пишете нам",
        text: "В Telegram или WhatsApp — как вам удобнее.",
      },
      {
        n: 2,
        title: "Согласовываем детали",
        text: "Обсуждаем дату, время, адрес и формат поздравления.",
      },
      {
        n: 3,
        title: "Встречаете праздник",
        text: "Дед Мороз и Снегурочка приезжают к вам и проводят поздравление.",
      },
    ],
  },
  finalCta: {
    title: "Пусть этот Новый год ребёнок запомнит надолго!",
    subtitle:
      "Напишите нам, чтобы обсудить дату и забронировать поздравление.",
    note: "Ответим на вопросы и подберём подходящее время.",
  },
  contacts: {
    phoneDisplay: "+7 (977) 776-60-81",
    phoneHref: "tel:+79777766081",
    telegram: "@kaknadodedoroz",
    telegramUrl: "https://t.me/kaknadodedoroz",
    /** Номер WhatsApp в международном формате без «+» */
    whatsappNumber: "79777766081",
  },
} as const;

export type FormatId = (typeof site.formats.items)[number]["id"];

const defaultMessage = "Здравствуйте! Хочу заказать поздравление Деда Мороза.";

export function telegramLink(message: string = defaultMessage): string {
  return `${site.contacts.telegramUrl}?text=${encodeURIComponent(message)}`;
}

export function whatsappLink(message: string = defaultMessage): string {
  return `https://wa.me/${site.contacts.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("ru-RU").format(value) + " ₽";
}
