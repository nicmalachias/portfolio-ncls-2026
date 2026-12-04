"use client";

import { useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/app/components/ui/button";
import { WordsStagger } from "@/app/components/ui/words-stagger";
import { useLenis } from "@/app/components/SmoothScrollProvider";
import { getIntroDelay } from "./Preloader";
import { EMAIL } from "./links";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Statement hero: type only. The headline fills the stage, vertically centred,
 * with the subhead and the two CTAs along the bottom.
 */
export function HomeHeroStatement() {
  const t = useTranslations("home");
  const [delay] = useState(getIntroDelay);
  const lenisRef = useLenis();

  // Lenis owns the scroll position, so a plain anchor jump lands in the wrong place
  function scrollToProjects(event: React.MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById("projetos");
    if (!target) return;
    event.preventDefault();
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(target, {
        duration: 1.4,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  const line = (order: number) => ({
    initial: { y: "55%", opacity: 0 },
    animate: { y: "0%", opacity: 1 },
    transition: { duration: 1.1, ease, delay: delay + order * 0.12 },
  });

  return (
    <MotionConfig reducedMotion="user">
      <section className="container mx-auto px-6 lg:px-8">
        <div className="flex min-h-[calc(100svh-5rem)] flex-col pb-10 md:pb-14">
          <div className="flex flex-1 items-center py-12 [container-type:inline-size] md:py-16">
            <h1 className="font-display text-[clamp(2.75rem,9.4cqw,9.75rem)] font-medium leading-[0.98] tracking-[-0.035em]">
              <motion.span {...line(0)} className="block">
                {t("headlineLead")} {t("headlineName")}
              </motion.span>
              <motion.span {...line(1)} className="block text-balance">
                {t("headlineRest")}{" "}
                <span className="text-primary">{t("headlineAccent")}</span>
              </motion.span>
            </h1>
          </div>

          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[44ch] text-lg leading-snug text-muted md:text-xl">
              <WordsStagger delay={delay + 0.6} stagger={0.03} speed={0.6}>
                {t("subhead")}
              </WordsStagger>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: delay + 0.9 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Button asChild size="pill">
                <a href="#projetos" onClick={scrollToProjects}>
                  {t("seeProjects")}
                  <ArrowDown aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="pill" variant="outline">
                <a href={`mailto:${EMAIL}`}>
                  {t("contact")}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
