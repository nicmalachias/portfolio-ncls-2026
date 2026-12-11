import type { Project } from "@/app/types/projects";

/**
 * Turns free text into a URL segment: lowercase ASCII words joined by hyphens.
 * Accents are folded rather than dropped, so "Cirurgia" and "Cirúrgia" both
 * reach the same readable segment instead of losing the letter entirely.
 */
export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * The URL segment a project is served at.
 *
 * A stored `slug` wins, so the URL survives a title edit once one is pinned in
 * the admin. Projects saved before the field existed have none, so the title
 * stands in — that keeps every URL readable without a Firestore migration.
 * The id is the last resort, for a title that holds no usable characters.
 */
export function projectSlug(
  project: Pick<Project, "id" | "title" | "slug">
): string {
  const stored = project.slug ? slugify(project.slug) : "";
  if (stored) return stored;
  return slugify(project.title ?? "") || project.id;
}

/**
 * `desired` if no other project answers to it, else the first free `-2`, `-3`…
 * Two projects sharing a slug would make one of them unreachable, so the admin
 * settles the clash when it saves rather than letting it reach the router.
 */
export function uniqueSlug(desired: string, taken: Iterable<string>): string {
  const used = new Set(taken);
  if (!used.has(desired)) return desired;
  for (let n = 2; ; n += 1) {
    const candidate = `${desired}-${n}`;
    if (!used.has(candidate)) return candidate;
  }
}
