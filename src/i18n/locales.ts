export const supportedLocales = ["en", "es"] as const;
export type SupportedLocale = (typeof supportedLocales)[number];
export const defaultLocale: SupportedLocale = "en";

export function isSupportedLocale(
  value: string | undefined,
): value is SupportedLocale {
  return supportedLocales.includes(value as SupportedLocale);
}

export function resolveLocale(value: string | undefined): SupportedLocale {
  return isSupportedLocale(value) ? value : defaultLocale;
}

export function getOppositeLocale(locale: SupportedLocale): SupportedLocale {
  return locale === "en" ? "es" : "en";
}
