"use client";

import { motion, MotionConfig } from "framer-motion";
import { BezierCurve, Code, PencilSimpleLine } from "@phosphor-icons/react";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/app/i18n/navigation";
import { Button } from "@/app/components/ui/button";
import { WordsStagger } from "@/app/components/ui/words-stagger";

const ease = [0.16, 1, 0.3, 1] as const;
const steps = [
  { key: "sketch", Icon: PencilSimpleLine },
  { key: "design", Icon: BezierCurve },
  { key: "code", Icon: Code },
] as const;

/** "How I work": the three stages the hero promises, from first sketch to final code. */
export function HomeProcess() {
  const t = useTranslations("home");

  return (
    <MotionConfig reducedMotion="user">
      <section className="container mx-auto px-6 py-24 md:py-36 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-[clamp(2.75rem,7vw,6rem)] leading-none tracking-[-0.02em]">
            <WordsStagger inView stagger={0.06} speed={0.6}>
              {t("processTitle")}
            </WordsStagger>
          </h2>
          <Button asChild variant="outline" size="pill" className="self-start md:self-auto">
            <Link href="/about">
              {t("introCta")}
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <ol className="mt-12 md:mt-20">
          {steps.map(({ key, Icon }, index) => (
            <motion.li
              key={key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease, delay: index * 0.1 }}
              className="group grid gap-x-8 gap-y-4 border-t border-border py-8 last:border-b md:grid-cols-12 md:items-center md:py-10"
            >
              <div className="flex items-center gap-5 md:col-span-6 md:gap-7">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground md:size-20">
                  <Icon aria-hidden="true" weight="duotone" className="size-7 md:size-9" />
                </span>
                <h3 className="font-display text-[clamp(2.25rem,5vw,4.5rem)] leading-none tracking-[-0.02em] transition-colors duration-300 group-hover:text-primary">
                  {t(`process.${key}.title`)}
                </h3>
              </div>
              <p className="max-w-[40ch] text-lg leading-snug text-muted-foreground text-pretty md:col-span-6 md:text-xl">
                {t(`process.${key}.text`)}
              </p>
            </motion.li>
          ))}
        </ol>
      </section>
    </MotionConfig>
  );
}
