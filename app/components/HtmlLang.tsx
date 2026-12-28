"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import { htmlLang } from "@/app/lib/seo";

/**
 * The root layout sets <html lang> on the server but isn't rendered again when
 * the language is switched in the browser, so the attribute is kept in step here.
 */
export function HtmlLang() {
  const locale = useLocale();

  useEffect(() => {
    document.documentElement.lang = htmlLang(locale);
  }, [locale]);

  return null;
}
