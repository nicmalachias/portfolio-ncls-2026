import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Preloader } from "@/app/components/home/Preloader";
import { HomeHeroStatement } from "@/app/components/home/HomeHeroStatement";
import { HomeClients } from "@/app/components/home/HomeClients";
import { HomeTestimonials } from "@/app/components/home/HomeTestimonials";
import { HomeProjects } from "@/app/components/home/HomeProjects";
import { getProjects } from "@/app/lib/getProjects";
import { buildMetadata } from "@/app/lib/seo";

// Refresh project data at most once a minute.
export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  return buildMetadata({
    locale,
    title: t("title"),
    description: t("description"),
  });
}

export default async function Home() {
  const projects = await getProjects();

  return (
    <>
      <Preloader />
      <HomeHeroStatement />
      <HomeClients />
      <HomeTestimonials />
      <HomeProjects projects={projects} />
    </>
  );
}
