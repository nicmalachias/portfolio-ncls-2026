"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useLenis } from "@/app/components/SmoothScrollProvider";

export function BackToTopButton() {
  const t = useTranslations("footer");
  const lenisRef = useLenis();

  function scrollToTop() {
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(0, {
        duration: 2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="group flex items-center gap-2 text-white/85 transition-colors duration-300 hover:text-white"
    >
      {t("backToTop")}
      <ArrowUp
        aria-hidden="true"
        className="size-4 transition-transform duration-300 group-hover:-translate-y-1"
      />
    </button>
  );
}
