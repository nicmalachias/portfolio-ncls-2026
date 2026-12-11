import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ProjectDetailContent } from "@/app/components/projects/ProjectDetailContent";
import { getProjects } from "@/app/lib/getProjects";
import { getDescription } from "@/app/utils/projectLocale";
import { buildMetadata, toMetaDescription } from "@/app/lib/seo";

// Refresh project data at most once a minute.
export const revalidate = 60;

type PageParams = { params: Promise<{ locale: string; id: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { locale, id } = await params;
  const projects = await getProjects();
  const project = projects.find((item) => item.id === id);
  const t = await getTranslations({ locale, namespace: "metadata" });

  // An unknown id renders the 404 below; keep that response out of the index.
  if (!project) {
    return { title: t("title"), robots: { index: false, follow: true } };
  }

  return buildMetadata({
    locale,
    path: `projects/${project.id}`,
    title: t("projectTitle", { title: project.title }),
    // Descriptions are rich text, so the tags have to come off first.
    description: toMetaDescription(
      getDescription(project, locale),
      t("projectDescriptionFallback")
    ),
    // Size is unknown for uploaded covers, so it is left out rather than guessed.
    image: project.coverUrl
      ? { url: project.coverUrl, alt: project.title }
      : undefined,
    type: "article",
  });
}

export default async function ProjectDetailsPage({ params }: PageParams) {
  const { id } = await params;
  const projects = await getProjects();
  const index = projects.findIndex((project) => project.id === id);

  // Answer 404 instead of serving a "not found" screen with a 200, which
  // search engines treat as a soft 404 and may index.
  if (index === -1) notFound();

  return (
    <ProjectDetailContent
      project={projects[index]}
      nextProject={projects[index + 1] ?? null}
      position={index + 1}
      total={projects.length}
    />
  );
}
