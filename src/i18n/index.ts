import messages from './zh-CN.json' with { type: 'json' };

export type Language = 'zh-CN' | 'en';
export type LanguagePreference = Language | 'system';

const KEY = 'boombuds.language';
const translations: Readonly<Record<string, string>> = messages;

export function systemLanguage(locale: string | undefined): Language {
  return /^en(?:-|$)/i.test(locale ?? '') ? 'en' : 'zh-CN';
}

export function getLanguagePreference(): LanguagePreference {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'en' || saved === 'zh-CN') return saved;
  } catch {
    // Storage may be unavailable in private or embedded browsing.
  }
  return 'system';
}

export function setLanguagePreference(preference: LanguagePreference): void {
  if (preference === 'system') localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, preference);
}

function deviceLocale(): string | undefined {
  const host = (globalThis as typeof globalThis & {
    AndroidHost?: { getLocale?: () => string };
  }).AndroidHost;
  return host?.getLocale?.() ?? globalThis.navigator?.language;
}

const preference = getLanguagePreference();
export const language = preference === 'system' ? systemLanguage(deviceLocale()) : preference;

export function t(source: string, ...values: readonly unknown[]): string {
  const message = language === 'zh-CN' && Object.prototype.hasOwnProperty.call(translations, source)
    ? translations[source]
    : source;
  return message.replace(/\{(\d+)\}/g, (token, index: string) => Number(index) < values.length ? String(values[Number(index)]) : token);
}

/** The suffix of a bundled scheme name describes its supported player count. */
export function schemeName(name: string): string {
  const suffix = /(?:\s*\(\d+(?: ONLY|\+)?\))+$/.exec(name);
  return suffix ? t(name.slice(0, suffix.index)) + suffix[0] : t(name);
}
