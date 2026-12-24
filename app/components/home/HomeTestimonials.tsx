"use client";

import { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Code, Handshake, Sparkles, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/app/components/ui/button";
import { WordsStagger } from "@/app/components/ui/words-stagger";

const ease = [0.16, 1, 0.3, 1] as const;

/** One icon per testimonial, in the same order as the messages file. */
const icons = [Sparkles, Code, Zap, Handshake] as const;

type Testimonial = {
  quote: string;
  /** Who said it, or the kind of review it came from when the author isn't named */
  source: string;
  /** Company and year */
  detail: string;
};

/**
 * What clients say, right after the logos that name them. Icons and column rules
 * carry the section, and the heading stays well under the projects title below so
 * the two blocks never read as the same thing twice.
 */
export function HomeTestimonials() {
  const t = useTranslations("home");
  const items = t.raw("testimonials.items") as Testimonial[];

  const trackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      const start = track.scrollLeft <= 2;
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      setEdges((prev) =>
        prev.start === start && prev.end === end ? prev : { start, end },
      );
    };

    update();
    track.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(track);

    return () => {
      track.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    const [first, second] = track?.querySelectorAll("li") ?? [];
    if (!track || !first || !second) return;

    track.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  if (!items?.length) return null;

  return (
    <MotionConfig reducedMotion="user">
      <section className="py-28 md:py-40">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="text-sm font-medium text-primary md:text-base">
            {t("testimonials.label")}
          </p>
          <div className="mt-5 flex items-end justify-between gap-6 md:mt-6">
            <h2 className="max-w-[22ch] font-display text-[clamp(1.875rem,3.4vw,3rem)] leading-[1.1] tracking-[-0.02em] text-balance">
              <WordsStagger inView stagger={0.06} speed={0.6}>
                {t("testimonials.title")}
              </WordsStagger>
            </h2>
            <div className="flex shrink-0 gap-2">
              <Button
                variant="outline"
                size="icon"
                className="size-11 rounded-full md:size-12"
                aria-label={t("testimonials.prev")}
                disabled={edges.start}
                onClick={() => move(-1)}
              >
                <ArrowLeft aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="size-11 rounded-full md:size-12"
                aria-label={t("testimonials.next")}
                disabled={edges.end}
                onClick={() => move(1)}
              >
                <ArrowRight aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div
            ref={trackRef}
            role="region"
            aria-label={t("testimonials.label")}
            tabIndex={0}
            data-lenis-prevent-horizontal
            className="-mx-6 mt-16 snap-x snap-mandatory scroll-px-6 overflow-x-auto overflow-y-hidden px-6 outline-none [scrollbar-width:none] focus-visible:ring-[3px] focus-visible:ring-ring/50 md:mx-0 md:mt-24 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            <ul className="flex gap-14 md:gap-20">
              {items.map((item, index) => {
                const Icon = icons[index % icons.length];

                return (
                  <motion.li
                    key={`${item.source}-${index}`}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                    transition={{ duration: 0.8, ease, delay: index * 0.12 }}
                    className="relative w-[85%] shrink-0 snap-start before:absolute before:inset-y-0 before:-left-7 before:w-px before:bg-foreground/15 first:before:hidden last:after:absolute last:after:left-full last:after:h-px last:after:w-6 md:last:after:hidden md:w-[calc((100%-5rem)/2)] md:before:-left-10 lg:w-[calc((100%-10rem)/3)]"
                  >
                    <figure className="flex h-full flex-col">
                      <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary md:size-14">
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="size-6 md:size-7"
                        />
                      </span>
                      <blockquote className="mt-8 text-lg leading-[1.45] text-pretty md:mt-10 md:text-xl">
                        {item.quote}
                      </blockquote>
                      <figcaption className="mt-auto pt-10 text-sm text-muted-foreground md:pt-14 md:text-base">
                        <span className="block font-medium text-foreground">
                          {item.source}
                        </span>
                        <span className="mt-1 block">{item.detail}</span>
                      </figcaption>
                    </figure>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
