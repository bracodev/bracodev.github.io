import { uiDictionaries, type UiDictionary } from "./dictionaries";
import {
  getOppositeLocale,
  supportedLocales,
  type SupportedLocale,
} from "./locales";

export interface LocalizedSeoRoutes {
  canonicalUrl: string;
  otherLocalePath: string;
  alternateUrls: Record<SupportedLocale, string>;
  xDefaultUrl: string;
}

export function getDictionary(locale: SupportedLocale): UiDictionary {
  return uiDictionaries[locale];
}

export function getLocalizedStaticPaths() {
  return supportedLocales.map((lang) => ({ params: { lang } }));
}

export function buildLocalizedSeoRoutes(
  siteOrigin: string,
  currentPathname: string,
  currentLocale: SupportedLocale,
  explicitAlternatePath?: string,
  explicitCanonicalPath?: string,
): LocalizedSeoRoutes {
  const cleanOrigin = siteOrigin.replace(/\/$/, "");
  const oppositeLocale = getOppositeLocale(currentLocale);

  const fallbackOppositePath = currentPathname.startsWith(`/${currentLocale}/`)
    ? currentPathname.replace(`/${currentLocale}/`, `/${oppositeLocale}/`)
    : currentPathname === `/${currentLocale}`
      ? `/${oppositeLocale}`
      : `/${oppositeLocale}`;

  const resolvedOppositePath = explicitAlternatePath || fallbackOppositePath;
  const resolvedCanonicalPath = explicitCanonicalPath || currentPathname;

  const alternatePaths: Record<SupportedLocale, string> = {
    en: currentLocale === "en" ? resolvedCanonicalPath : resolvedOppositePath,
    es: currentLocale === "es" ? resolvedCanonicalPath : resolvedOppositePath,
  };

  return {
    canonicalUrl: `${cleanOrigin}${resolvedCanonicalPath}`,
    otherLocalePath: resolvedOppositePath,
    alternateUrls: {
      en: `${cleanOrigin}${alternatePaths.en}`,
      es: `${cleanOrigin}${alternatePaths.es}`,
    },
    xDefaultUrl: `${cleanOrigin}${alternatePaths.en}`,
  };
}
