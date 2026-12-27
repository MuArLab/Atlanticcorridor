export const locales = ["fr", "en", "es"] as const;

export type Locale = (typeof locales)[number];

/** Langue d'origine du site, servie sans préfixe dans l'adresse. */
export const defaultLocale: Locale = "fr";

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  es: "Español",
};

export const openGraphLocales: Record<Locale, string> = {
  fr: "fr_MA",
  en: "en_GB",
  es: "es_ES",
};

export type Translations = Record<
  string,
  Record<Exclude<Locale, "fr">, string>
>;

export function isLocale(value: unknown): value is Locale {
  return locales.includes(value as Locale);
}

/** Rend la fonction t() qui traduit un texte français dans la langue donnée. */
export function createT<Key extends string>(
  locale: Locale,
  dictionary: Record<Key, Translations[string]>,
) {
  return (text: Key): string =>
    locale === "fr" ? text : (dictionary[text]?.[locale] ?? text);
}

/** « /contact » devient « /en/contact » ; le français garde l'adresse nue. */
export function localizePath(path: string, locale: Locale) {
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}

/** Adresse sans préfixe de langue, quelle que soit la langue de la page. */
export function stripLocale(path: string) {
  const [, first, ...rest] = path.split("/");
  return isLocale(first) ? `/${rest.join("/")}` : path;
}

/** Balises hreflang : la même page dans chaque langue. */
export function languageAlternates(path: string, base = "") {
  return {
    ...Object.fromEntries(
      locales.map((locale) => [locale, base + localizePath(path, locale)]),
    ),
    "x-default": base + path,
  };
}
