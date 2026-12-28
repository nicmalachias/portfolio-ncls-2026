import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { HtmlLang } from "../components/HtmlLang";
import { SmoothScrollProvider } from "../components/SmoothScrollProvider";
import { PageTransition } from "../components/PageTransition";
import { FooterReveal } from "../components/FooterReveal";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { routing } from "../i18n/routing";
import { SITE_NAME, SITE_URL } from "../lib/seo";
import { notFound } from "next/navigation";

/**
 * Fallback title and description only.
 * Canonical, hreflang and Open Graph belong to each page: a canonical set here
 * would be inherited by every page that did not override it, pointing them all
 * at the homepage.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "pt" | "en")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <HtmlLang />
      <SmoothScrollProvider>
        {/* Page layer; the pinned footer rises over it at the end of the scroll */}
        <div className="relative z-10 bg-background flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 pt-20">
            <PageTransition>{children}</PageTransition>
          </main>
        </div>
        {/* Footer pinned to the screen, fading in over the page as it ends */}
        <FooterReveal>
          <Footer />
        </FooterReveal>
      </SmoothScrollProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: SITE_NAME,
            url: SITE_URL,
            image: `${SITE_URL}/images/og-image.jpg`,
            jobTitle: "UI/UX Designer & Front-end Developer",
            sameAs: [
              "https://www.linkedin.com/in/nicolas-malachias/",
              "https://github.com/nicmalachias",
            ],
          }),
        }}
      />
      <Analytics />
    </NextIntlClientProvider>
  );
}
