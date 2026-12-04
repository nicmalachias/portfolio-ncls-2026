"use client";

import { motion } from "framer-motion";
import { WordsStagger } from "@/app/components/ui/words-stagger";
import { useFooterRevealed } from "./FooterShell";

const ease = [0.16, 1, 0.3, 1] as const;

/** Same word-by-word entrance as the rest of the site, played when the footer rises. */
export function FooterWords({
  children,
  delay = 0,
}: {
  children: string;
  delay?: number;
}) {
  const revealed = useFooterRevealed();
  return (
    <WordsStagger autoStart={revealed} delay={delay} stagger={0.06} speed={0.6}>
      {children}
    </WordsStagger>
  );
}

/** Rises into place like the hero headline (big) or its buttons (small). */
export function FooterRise({
  children,
  delay = 0,
  big = false,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  big?: boolean;
  className?: string;
}) {
  const revealed = useFooterRevealed();
  const hidden = big ? { y: "55%", opacity: 0 } : { y: 20, opacity: 0 };
  return (
    <motion.div
      initial={hidden}
      animate={revealed ? { y: 0, opacity: 1 } : hidden}
      transition={{
        duration: revealed ? (big ? 1.1 : 0.8) : 0.2,
        ease,
        delay: revealed ? delay : 0,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
