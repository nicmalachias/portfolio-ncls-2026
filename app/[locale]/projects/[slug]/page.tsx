import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { ProjectDetailContent } from "@/app/components/projects/ProjectDetailContent";
import { getProjects } from "@/app/lib/getProjects";
import { getDescription } from "@/app/utils/projectLocale";
import { buildMetadata, localePath, toMetaDescription } from "@/app/lib/seo";
import { projectSlug, slugify } from "@/app/lib/slug";
import type { Project } from "@/app/types/projects";

// Refresh project data at most once a minute.
export const revalidate = 60;

type PageParams = { params: Promise<{ locale: string; slug: string }> };

type Match = { index: number; canonical: boolean };

/**
 * Finds the project a URL segment points at.
 *
 * `canonical` means the segment is the project's current slug, so the page
 * renders. Otherwise the segment is an older address for the same project — a
 * Firestore id, or the title-derived slug it answered to before one was pinned
 * in the admin — and the caller redirects, so only one URL is ever indexed.
 */
function matchProject(projects: Project[], segment: string): Match | null {
  const current = projects.findIndex(
    (project) => projectSlug(project) === segment
  );
  if (current !== -1) return { index: current, canonical: true };

  const older = projects.findIndex(
    (project) =>
      project.id === segment || slugify(project.title ?? "") === segment
  );
  if (older !== -1) return { index: older, canonical: false };

  return null;
}

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { locale, slug } = await params;
  const projects = await getProjects();
  const match = matchProject(projects, slug);
  const t = await getTranslations({ locale, namespace: "metadata" });

  // An unknown slug renders the 404 below, and an older one redirects; keep
  // both responses out of the index.
  if (!match?.canonical) {
    return { title: t("title"), robots: { index: false, follow: true } };
  }

  const project = projects[match.index];
  return buildMetadata({
    locale,
    path: `projects/${projectSlug(project)}`,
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
  const { locale, slug } = await params;
  const projects = await getProjects();
  const match = matchProject(projects, slug);

  // Answer 404 instead of serving a "not found" screen with a 200, which
  // search engines treat as a soft 404 and may index.
  if (!match) notFound();

  const project = projects[match.index];

  // Send an older address to the current slug, keeping the reader's language.
  if (!match.canonical) {
    permanentRedirect(localePath(locale, `projects/${projectSlug(project)}`));
  }

  return (
    <ProjectDetailContent
      project={project}
      nextProject={projects[match.index + 1] ?? null}
      position={match.index + 1}
      total={projects.length}
    />
  );
}
