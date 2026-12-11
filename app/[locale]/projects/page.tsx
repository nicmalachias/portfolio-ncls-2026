import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ProjectsContent } from "@/app/components/projects/ProjectsContent";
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
    path: "projects",
    title: t("projectsTitle"),
    description: t("projectsDescription"),
  });
}

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <ProjectsContent projects={projects} />;
}
