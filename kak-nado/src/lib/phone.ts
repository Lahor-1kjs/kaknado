/** Маска и валидация российского номера +7 */

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

/** Нормализует ввод к 11 цифрам, начиная с 7 */
export function normalizeRuPhoneDigits(raw: string): string {
  let d = digitsOnly(raw);
  if (d.startsWith("8")) d = "7" + d.slice(1);
  if (d.startsWith("9") && d.length <= 10) d = "7" + d;
  if (!d.startsWith("7")) d = "7" + d.replace(/^7*/, "");
  return d.slice(0, 11);
}

export function formatRuPhoneMask(raw: string): string {
  const d = normalizeRuPhoneDigits(raw);
  const rest = d.slice(1);
  let out = "+7";
  if (rest.length === 0) return out;
  out += " (" + rest.slice(0, 3);
  if (rest.length < 3) return out;
  out += ") " + rest.slice(3, 6);
  if (rest.length < 6) return out;
  out += "-" + rest.slice(6, 8);
  if (rest.length < 8) return out;
  out += "-" + rest.slice(8, 10);
  return out;
}

export function isValidRuPhone(raw: string): boolean {
  const d = normalizeRuPhoneDigits(raw);
  return /^7\d{10}$/.test(d);
}

export function toE164(raw: string): string {
  return "+" + normalizeRuPhoneDigits(raw);
}
