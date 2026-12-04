"use client";

import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/app/i18n/navigation";
import { Button } from "@/app/components/ui/button";
import { WordsStagger } from "@/app/components/ui/words-stagger";

const ease = [0.16, 1, 0.3, 1] as const;

/** Proof after the hero's promise: three results, in the same stat pattern as the About page. */
export function HomeStats({ projectCount }: { projectCount: number }) {
  const t = useTranslations("home");

  const stats = [
    { value: `300${t("stat1Suffix")}`, label: t("stat1Label") },
    { value: "+20%", label: t("stat2Label") },
    // Hidden until there is at least one published project
    ...(projectCount > 0
      ? [{ value: String(projectCount), label: t("stat3Label") }]
      : []),
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section className="container mx-auto px-6 py-24 md:py-36 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[clamp(2.75rem,7vw,6rem)] leading-none tracking-[-0.02em]">
            <WordsStagger inView stagger={0.06} speed={0.6}>
              {t("statsTitle")}
            </WordsStagger>
          </h2>
          <Button asChild variant="outline" size="pill" className="self-start md:self-auto">
            <Link href="/about">
              {t("introCta")}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <dl className="mt-12 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-10">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease, delay: index * 0.1 }}
              className="flex flex-col-reverse justify-end gap-3 border-t border-border pt-6 md:pt-8"
            >
              <dt className="max-w-[26ch] text-lg leading-snug text-muted-foreground text-pretty md:text-xl">
                {stat.label}
              </dt>
              <dd className="font-display text-[clamp(3.5rem,7.5vw,6.5rem)] leading-none tracking-[-0.03em] text-primary">
                {stat.value}
              </dd>
            </motion.div>
          ))}
        </dl>
      </section>
    </MotionConfig>
  );
}
