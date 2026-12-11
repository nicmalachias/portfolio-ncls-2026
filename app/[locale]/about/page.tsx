import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AboutHero } from "@/app/components/about/AboutHero";
import { AboutTimeline } from "@/app/components/about/AboutTimeline";
import { buildMetadata } from "@/app/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return buildMetadata({
    locale,
    path: "about",
    title: t("aboutTitle"),
    description: t("aboutDescription"),
  });
}

export default function SobreMim() {
  return (
    <>
      <AboutHero />
      <AboutTimeline />
    </>
  );
}
