"use client";

import { createContext, useContext, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FooterAura } from "./FooterAura";

const RevealedContext = createContext(false);

/** True once the footer has risen far enough for its texts to animate in. */
export const useFooterRevealed = () => useContext(RevealedContext);

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/**
 * The footer arrives like a tide: as the page reaches its end, a dark dome with a soft
 * edge rises from the bottom of the screen and the page behind it blurs, then
 * the footer's texts animate in.
 */
export function FooterShell({ children }: { children: React.ReactNode }) {
  // The footer is pinned to the screen (see FooterReveal), so progress is how much
  // of the last screen-height of the page has been scrolled
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, (y) => {
    if (typeof window === "undefined") return 0;
    const end = document.documentElement.scrollHeight - window.innerHeight;
    return end > 0 ? clamp01(1 - (end - y) / window.innerHeight) : 0;
  });
  const eased = useSpring(progress, { stiffness: 120, damping: 26 });
  const tide = useTransform(eased, (p) => clamp01((p - 0.08) / 0.8));

  const dome = (scale: number) => (t: number) =>
    `radial-gradient(${(45 + t * 205) * scale}% ${t * 225 * scale}% at 50% 114%, #000 55%, transparent 100%)`;
  const auraMask = useTransform(tide, dome(1));
  const blurMask = useTransform(tide, dome(1.35));
  const auraOpacity = useTransform(tide, (t) => clamp01(t * 1.7));
  const backdrop = useTransform(
    tide,
    (t) => `blur(${clamp01(t * 2.5) * 14}px)`,
  );

  const contentOpacity = useTransform(tide, (t) => clamp01((t - 0.45) * 3.2));
  const contentPointer = useTransform(tide, (t) =>
    t > 0.67 ? "auto" : "none",
  );

  // Texts play their entrance when the dome is mostly up, and reset when it recedes
  const [revealed, setRevealed] = useState(false);
  // Nothing is drawn, and the glow does not animate, until the dome starts to rise
  const [active, setActive] = useState(false);
  useMotionValueEvent(tide, "change", (t) => {
    setActive(t > 0);
    if (t > 0.62) setRevealed(true);
    else if (t < 0.4) setRevealed(false);
  });

  return (
    <footer className="relative text-white">
      {active && (
        <>
          {/* Pinned to the screen, so the dome rises over the page instead of scrolling with it */}
          <motion.div
            aria-hidden="true"
            style={{
              backdropFilter: backdrop,
              WebkitBackdropFilter: backdrop,
              maskImage: blurMask,
              WebkitMaskImage: blurMask,
            }}
            className="pointer-events-none fixed inset-0"
          />
          <motion.div
            aria-hidden="true"
            style={{
              opacity: auraOpacity,
              maskImage: auraMask,
              WebkitMaskImage: auraMask,
            }}
            className="pointer-events-none fixed inset-0 bg-espresso"
          >
            <FooterAura />
          </motion.div>
        </>
      )}
      <motion.div
        style={{
          opacity: contentOpacity,
          pointerEvents: contentPointer,
        }}
        className="relative"
      >
        <RevealedContext.Provider value={revealed}>
          {children}
        </RevealedContext.Provider>
      </motion.div>
    </footer>
  );
}
