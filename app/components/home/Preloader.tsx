"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "@/app/components/SmoothScrollProvider";

// Plays once per full page load; coming back to the home page by link skips it.
let played = false;

// Set before first paint by the inline script in app/layout.tsx, on browsers
// that have already seen the preloader; globals.css hides the curtain with it.
const introSeen = () =>
  typeof document !== "undefined" &&
  "introSeen" in document.documentElement.dataset;

const HOLD_MS = 1000;
const COLUMNS = 5;
const ease = [0.76, 0, 0.24, 1] as const;
const easeOut = [0.16, 1, 0.3, 1] as const;

/** Seconds the hero should wait before animating in. */
export function getIntroDelay() {
  return played || introSeen() ? 0.1 : HOLD_MS / 1000 + 0.25;
}

export function Preloader() {
  const [show, setShow] = useState(!played);
  const lenisRef = useLenis();

  useEffect(() => {
    if (played) return;

    // On later visits and with reduced motion the curtain is dropped at once and
    // the page is never locked.
    const skip =
      introSeen() ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = lenisRef?.current;
    if (!skip) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    }
    const release = () => {
      document.documentElement.style.overflow = "";
      lenis?.start();
    };

    const timer = window.setTimeout(
      () => {
        played = true;
        try {
          localStorage.setItem("intro-seen", "1");
        } catch {
          // Storage blocked: the preloader just plays again next time
        }
        setShow(false);
        release();
      },
      skip ? 0 : HOLD_MS,
    );
    return () => {
      window.clearTimeout(timer);
      release();
    };
  }, [lenisRef]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          role="status"
          aria-label="Carregando"
          className="preloader fixed inset-0 z-[100] text-[#F4EEE6]"
          initial="hidden"
          animate="shown"
          exit="leave"
          variants={{ leave: { transition: { when: "afterChildren" } } }}
        >
          {/* Curtain: columns that lift one after the other (stairs) */}
          <div aria-hidden="true" className="absolute inset-0 flex">
            {Array.from({ length: COLUMNS }, (_, index) => (
              <motion.span
                key={index}
                className="-mr-px h-full flex-1 bg-espresso"
                variants={{
                  leave: {
                    y: "-101%",
                    transition: {
                      duration: 0.65,
                      ease,
                      delay: 0.1 + index * 0.06,
                    },
                  },
                }}
              />
            ))}
          </div>

          {/* Logo only: letters rise in, then leave upwards as the stairs lift */}
          <p
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center font-Odasans text-[clamp(4.5rem,17vw,13rem)] leading-none text-[#CCA37D]"
          >
            <span className="flex overflow-hidden">
              {"NCLS".split("").map((letter, index) => (
                <motion.span
                  key={index}
                  className="inline-block"
                  variants={{
                    hidden: { y: "110%" },
                    shown: {
                      y: "0%",
                      transition: {
                        duration: 0.6,
                        ease: easeOut,
                        delay: 0.05 + index * 0.06,
                      },
                    },
                    leave: {
                      y: "-110%",
                      transition: {
                        duration: 0.35,
                        ease: "easeIn",
                        delay: index * 0.03,
                      },
                    },
                  }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
