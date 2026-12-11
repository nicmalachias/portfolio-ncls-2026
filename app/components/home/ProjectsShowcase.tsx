"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/app/i18n/navigation";
import { Badge } from "@/app/components/ui/badge";
import type { Project } from "@/app/types/projects";
import { projectSlug } from "@/app/lib/slug";

const ease = [0.16, 1, 0.3, 1] as const;

// Wide and narrow cards alternate, and every second one sits lower, so the grid reads
// as staggered. Covers are landscape artwork, so every card keeps a landscape frame.
const layout = [
  "md:col-span-7",
  "md:col-span-5 md:mt-32",
  "md:col-span-5",
  "md:col-span-7 md:mt-32",
];

/**
 * Featured projects as an editorial grid: the cover does the talking, with the
 * number, title and tags on one line underneath. The whole card is the link.
 */
export function ProjectsShowcase({
  projects,
  className,
}: {
  projects: Project[];
  className?: string;
}) {
  const t = useTranslations("home");
  const tp = useTranslations("projects");
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <MotionConfig reducedMotion="user">
      <ol
        className={`container mx-auto grid gap-x-8 gap-y-14 px-6 md:grid-cols-12 md:gap-y-20 lg:px-8 ${className ?? ""}`}
      >
        {projects.map((project, index) => {
          const cell = layout[index % layout.length];
          return (
            <motion.li
              key={project.id}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
              // The right-hand card of each row follows the left one, so rows arrive as a wave
              transition={{ duration: 0.9, ease, delay: (index % 2) * 0.12 }}
              className={cell}
            >
              <Link
                href={`/projects/${projectSlug(project)}` as `/projects/${string}`}
                className="group block rounded-[2rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-primary/10 md:rounded-[2rem]">
                  <Image
                    src={project.coverUrl}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 58vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] motion-reduce:transition-none"
                  />
                  {/* Desktop only, arriving with the hover; on touch the arrow by the title does this job */}
                  <span className="absolute bottom-6 right-6 hidden h-12 translate-y-3 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:flex">
                    {t("viewProject")}
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </span>
                </div>

                <div className="mt-5 flex flex-col-reverse gap-3 md:mt-6 md:flex-row md:items-start md:justify-between md:gap-6">
                  <div className="flex items-baseline gap-4">
                    <span className="text-sm tabular-nums text-muted-foreground">
                      {pad(index + 1)}
                    </span>
                    <h3 className="font-display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[1.05] tracking-[-0.02em] text-balance transition-colors duration-300 group-hover:text-primary">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="ml-auto size-6 shrink-0 self-center text-primary md:hidden"
                    />
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2 md:justify-end md:pt-1">
                    {project.type === "case_study" && (
                      <Badge>{tp("caseStudy")}</Badge>
                    )}
                    {project.discipline && (
                      <Badge variant="outline" className="text-muted-foreground">
                        {tp(`discipline.${project.discipline}`)}
                      </Badge>
                    )}
                  </div>
                </div>
              </Link>
            </motion.li>
          );
        })}
      </ol>
    </MotionConfig>
  );
}
