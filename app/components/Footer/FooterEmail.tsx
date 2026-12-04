"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { EMAIL } from "@/app/components/home/links";
import { useFooterRevealed } from "./FooterShell";

// Same blur-in as the site's WordsStagger (Spell UI), letter by letter since an email is one word
const blurIn = {
  hidden: { opacity: 0, y: 10, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "tween", ease: "easeOut", duration: 0.6 },
  },
} as const;

/** The email, set huge. A click copies it; without clipboard access it opens the mail app. */
export function FooterEmail() {
  const t = useTranslations("footer");
  const [copied, setCopied] = useState(false);
  const revealed = useFooterRevealed();

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!navigator.clipboard) return;
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  // Same letter roll as the buttons: each letter goes up and the other text comes in from below
  const letters = (text: string, shown: boolean, from: string) =>
    text.split("").map((letter, i) => (
      <span
        key={i}
        className="roll-letter inline-block"
        style={{
          transitionDelay: `${i * 12}ms`,
          transform: shown ? "translateY(0)" : `translateY(${from})`,
        }}
      >
        {letter}
      </span>
    ));

  return (
    <a
      href={`mailto:${EMAIL}`}
      onClick={copy}
      aria-label={t("copyEmail")}
      className="group mt-4 flex w-fit max-w-full items-center gap-[0.25em] font-display text-[7.2cqw] font-medium leading-[1.05] tracking-[-0.035em] text-white md:mt-5"
    >
      <span className="relative block overflow-hidden whitespace-pre pb-[0.12em]">
        <motion.span
          aria-hidden="true"
          className="block"
          initial="hidden"
          animate={revealed ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.03, delayChildren: 0.15 },
            },
          }}
        >
          {letters(EMAIL, !copied, "-110%").map((letter, i) => (
            <motion.span key={i} variants={blurIn} className="inline-block">
              {letter}
            </motion.span>
          ))}
        </motion.span>
        <span aria-hidden="true" className="absolute inset-0 block">
          {letters(t("copied"), copied, "110%")}
        </span>
        <span aria-live="polite" className="sr-only">
          {copied ? t("copied") : EMAIL}
        </span>
      </span>
      <Copy
        aria-hidden="true"
        className={`hidden size-[0.32em] shrink-0 -translate-x-1 opacity-0 transition-[opacity,transform] duration-300 md:block ${
          copied ? "" : "group-hover:translate-x-0 group-hover:opacity-70"
        }`}
      />
    </a>
  );
}
