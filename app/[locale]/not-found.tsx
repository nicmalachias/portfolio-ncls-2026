import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/app/i18n/navigation";
import { Button } from "@/app/components/ui/button";
import { DotGrid, Rings } from "@/app/components/home/Decor";

/**
 * Shown for any `notFound()` raised inside a locale route — above all a project
 * slug that matches nothing. It renders inside the locale layout, so it keeps
 * the header, the footer and the reader's language.
 *
 * For this to be reached at all, the `notFound()` has to be thrown inside a
 * Suspense boundary; see the note in `projects/[slug]/page.tsx`.
 */

export const metadata: Metadata = {
  // A 404 is never worth indexing, whatever address led to it.
  robots: { index: false, follow: true },
};

export default async function LocaleNotFound() {
  const t = await getTranslations("notFound");

  return (
    <section className="relative overflow-hidden">
      <Rings
        aria-hidden="true"
        className="absolute -right-40 -top-40 hidden h-[30rem] w-[30rem] text-primary/30 [mask-image:radial-gradient(closest-side,black_35%,transparent_98%)] md:block"
      />
      <DotGrid
        aria-hidden="true"
        className="absolute -left-10 bottom-0 hidden h-64 w-64 text-primary/50 md:block"
      />

      <div className="container relative mx-auto flex min-h-[60svh] flex-col justify-center px-6 py-20 md:py-28 lg:px-8">
        <p className="text-sm font-medium text-primary md:text-base">
          {t("label")}
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.75rem,7vw,6rem)] leading-[0.95] tracking-[-0.02em] md:mt-6">
          {t("title")}
        </h1>
        <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-muted-foreground md:text-lg">
          {t("description")}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button asChild size="pill">
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              {t("backHome")}
            </Link>
          </Button>
          <Button asChild variant="outline" size="pill">
            <Link href="/projects">
              {t("seeProjects")}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
