"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/app/i18n/navigation";
import { Badge } from "@/app/components/ui/badge";
import type { Project } from "@/app/types/projects";
import { projectSlug } from "@/app/lib/slug";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Featured projects as an index: one line per project, set large. With a mouse,
 * the cover of the hovered line floats next to the pointer; on touch, each line
 * carries its cover above the title instead.
 */
export function ProjectsIndex({
  projects,
  className,
}: {
  projects: Project[];
  className?: string;
}) {
  const tp = useTranslations("projects");
  const pad = (value: number) => String(value).padStart(2, "0");

  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 220, damping: 26, mass: 0.6 });
  const y = useSpring(pointerY, { stiffness: 220, damping: 26, mass: 0.6 });

  function track(event: React.PointerEvent<HTMLOListElement>) {
    if (event.pointerType !== "mouse" || !listRef.current) return;
    const box = listRef.current.getBoundingClientRect();
    pointerX.set(event.clientX - box.left);
    pointerY.set(event.clientY - box.top);
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className={`container mx-auto px-6 lg:px-8 ${className ?? ""}`}>
        <ol
          ref={listRef}
          onPointerMove={track}
          onPointerLeave={() => setActive(null)}
          className="group/list relative"
        >
          {projects.map((project, index) => (
            <motion.li
              key={project.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease, delay: index * 0.06 }}
              className="border-t border-border last:border-b"
            >
              <Link
                href={`/projects/${projectSlug(project)}` as `/projects/${string}`}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActive(index);
                }}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                className="group block py-7 transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:py-9 md:group-hover/list:opacity-35 md:hover:!opacity-100"
              >
                {/* Touch has no hover, so the cover sits in the line itself */}
                <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-primary/10 md:hidden">
                  <Image
                    src={project.coverUrl}
                    alt=""
                    fill
                    sizes="92vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex items-center gap-4 md:gap-8">
                  <span className="self-start pt-2 text-sm tabular-nums text-muted-foreground md:pt-4">
                    {pad(index + 1)}
                  </span>
                  <h3 className="font-display text-[clamp(1.75rem,5.2vw,4.75rem)] leading-[1.02] tracking-[-0.03em] text-balance transition-[color,transform] duration-300 ease-out group-hover:text-primary md:group-hover:translate-x-3">
                    {project.title}
                  </h3>
                  <div className="ml-auto hidden shrink-0 flex-wrap justify-end gap-2 lg:flex">
                    {project.type === "case_study" && (
                      <Badge>{tp("caseStudy")}</Badge>
                    )}
                    {project.discipline && (
                      <Badge variant="outline" className="text-muted-foreground">
                        {tp(`discipline.${project.discipline}`)}
                      </Badge>
                    )}
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="ml-auto size-6 shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:size-8 lg:ml-0"
                  />
                </div>
              </Link>
            </motion.li>
          ))}

          {/* Floating cover: follows the pointer, cross-fading between projects */}
          <motion.div
            aria-hidden="true"
            style={{ x, y }}
            animate={{
              opacity: active === null ? 0 : 1,
              scale: active === null ? 0.85 : 1,
            }}
            transition={{ duration: 0.3, ease }}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
          >
            <div className="relative ml-8 aspect-[16/10] w-[clamp(18rem,28vw,26rem)] -translate-y-1/2 overflow-hidden rounded-[1.5rem] shadow-[0_30px_60px_-25px_rgb(0_0_0/0.45)]">
              {projects.map((project, index) => (
                <Image
                  key={project.id}
                  src={project.coverUrl}
                  alt=""
                  fill
                  sizes="28vw"
                  className={`object-cover transition-opacity duration-300 ${
                    active === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </ol>
      </div>
    </MotionConfig>
  );
}
