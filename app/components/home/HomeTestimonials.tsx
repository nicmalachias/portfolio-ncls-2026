"use client";

import { motion, MotionConfig } from "framer-motion";
import { Code, Handshake, Sparkles, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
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

  if (!items?.length) return null;

  return (
    <MotionConfig reducedMotion="user">
      <section className="py-28 md:py-40">
        <div className="container mx-auto px-6 lg:px-8">
          <p className="text-sm font-medium text-primary md:text-base">
            {t("testimonials.label")}
          </p>
          <h2 className="mt-5 max-w-[22ch] font-display text-[clamp(1.875rem,3.4vw,3rem)] leading-[1.1] tracking-[-0.02em] text-balance md:mt-6">
            <WordsStagger inView stagger={0.06} speed={0.6}>
              {t("testimonials.title")}
            </WordsStagger>
          </h2>

          <ul className="mt-16 grid gap-14 md:mt-24 md:grid-cols-2 md:gap-x-0 md:gap-y-24">
            {items.map((item, index) => {
              const Icon = icons[index % icons.length];

              return (
                <motion.li
                  key={`${item.source}-${index}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.8, ease, delay: index * 0.12 }}
                  className="border-t border-foreground/15 pt-10 md:border-t-0 md:pt-0 md:odd:pr-12 md:even:border-l md:even:pl-12"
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
                    <figcaption className="mt-10 text-sm text-muted-foreground md:mt-auto md:pt-14 md:text-base">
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
      </section>
    </MotionConfig>
  );
}
