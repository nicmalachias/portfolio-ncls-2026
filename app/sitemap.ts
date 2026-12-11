import type { MetadataRoute } from "next";
import { getProjects } from "@/app/lib/getProjects";
import { LOCALES, absoluteUrl, alternatesFor } from "@/app/lib/seo";
import { projectSlug } from "@/app/lib/slug";

// Projects come from Firestore, so the sitemap is rebuilt hourly.
export const revalidate = 3600;

/** One sitemap entry per locale for the same page, each listing every language. */
function entriesForPath(path: string, lastModified?: Date): MetadataRoute.Sitemap {
  const { languages } = alternatesFor(LOCALES[0], path);
  return LOCALES.map((locale) => ({
    url: absoluteUrl(locale, path),
    lastModified,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // getProjects() already swallows read failures and returns [], so a Firestore
  // outage costs us the project URLs, not the whole sitemap.
  const projects = await getProjects();

  const staticPages = ["", "projects", "about"].flatMap((path) =>
    entriesForPath(path)
  );

  const projectPages = projects.flatMap((project) =>
    entriesForPath(
      `projects/${projectSlug(project)}`,
      project.createdAt ? new Date(project.createdAt) : undefined
    )
  );

  return [...staticPages, ...projectPages];
}
