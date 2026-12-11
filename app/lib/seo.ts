import type { Metadata } from "next";

export const SITE_URL = "https://nicolasmalachias.com";
export const SITE_NAME = "Nícolas Malachias";
export const DEFAULT_OG_IMAGE = "/images/og-image.jpg";

/** Locales the site serves, and the one that carries no URL prefix. */
export const LOCALES = ["pt", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "pt";

/** hreflang value per locale (used in <link rel="alternate">). */
const HREFLANG: Record<Locale, string> = { pt: "pt-BR", en: "en" };
/** og:locale value per locale. */
const OG_LOCALE: Record<Locale, string> = { pt: "pt_BR", en: "en_US" };
/** <html lang> value per locale. */
const HTML_LANG: Record<Locale, string> = { pt: "pt-BR", en: "en" };

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function htmlLang(locale: string): string {
  return HTML_LANG[isLocale(locale) ? locale : DEFAULT_LOCALE];
}

/**
 * Builds a site path for a locale. Routing uses localePrefix "as-needed",
 * so the default locale carries no prefix: "/" and "/projects", never "/pt".
 */
export function localePath(locale: string, path = ""): string {
  const clean = path.replace(/^\/+/, "").replace(/\/+$/, "");
  const prefix = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
  if (!clean) return prefix || "/";
  return `${prefix}/${clean}`;
}

export function absoluteUrl(locale: string, path = ""): string {
  return `${SITE_URL}${localePath(locale, path)}`;
}

/** canonical for this page plus hreflang for every language it exists in. */
export function alternatesFor(locale: string, path = "") {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[HREFLANG[l]] = absoluteUrl(l, path);
  languages["x-default"] = absoluteUrl(DEFAULT_LOCALE, path);
  return { canonical: absoluteUrl(locale, path), languages };
}

/**
 * Turns rich-text HTML into a plain meta description, trimmed to `max`.
 * Project descriptions come from the editor as HTML, so tags and entities
 * have to go before the text can sit in a <meta> tag.
 */
export function toMetaDescription(
  raw: string | undefined,
  fallback: string,
  max = 155
): string {
  if (!raw) return fallback;
  const text = raw
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return fallback;
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  const trimmed = lastSpace > 60 ? cut.slice(0, lastSpace) : cut;
  return `${trimmed.replace(/[\s.,;:!?-]+$/, "")}…`;
}

/**
 * Complete metadata for one page.
 * Next.js replaces `openGraph` and `twitter` wholesale when a page defines
 * them, so each page builds the whole object rather than inheriting half of
 * it from the layout.
 */
export function buildMetadata({
  locale,
  path = "",
  title,
  description,
  image = { url: DEFAULT_OG_IMAGE, width: 1200, height: 675 },
  type = "website",
}: {
  locale: string;
  path?: string;
  title: string;
  description: string;
  /** Width and height are optional: omit them when the size is unknown. */
  image?: { url: string; width?: number; height?: number; alt?: string };
  type?: "website" | "article";
}): Metadata {
  const images = [{ ...image, alt: image.alt ?? title }];
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: OG_LOCALE[isLocale(locale) ? locale : DEFAULT_LOCALE],
      url: absoluteUrl(locale, path),
      title,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
