"use client";

import { motion, MotionConfig } from "framer-motion";

const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")";

const blobs = [
  {
    // rust
    className: "left-[-16%] bottom-[-30%] h-[78%] w-[58%]",
    color: "#B5522A",
    drift: { x: ["0%", "8%", "0%"], y: ["0%", "-6%", "0%"] },
    duration: 22,
  },
  {
    // olive
    className: "left-[20%] bottom-[-34%] h-[64%] w-[56%]",
    color: "#7C8440",
    drift: { x: ["0%", "-7%", "0%"], y: ["0%", "-9%", "0%"] },
    duration: 28,
  },
  {
    // terracotta
    className: "right-[-14%] bottom-[-22%] h-[60%] w-[46%]",
    color: "#CF6A3C",
    drift: { x: ["0%", "-9%", "0%"], y: ["0%", "5%", "0%"] },
    duration: 25,
  },
  {
    // gold
    className: "right-[-6%] bottom-[22%] h-[40%] w-[34%] opacity-70",
    color: "#D9A441",
    drift: { x: ["0%", "-10%", "0%"], y: ["0%", "8%", "0%"] },
    duration: 31,
  },
  {
    // wine
    className: "left-[-8%] bottom-[26%] h-[34%] w-[30%] opacity-70",
    color: "#8A3F4A",
    drift: { x: ["0%", "9%", "0%"], y: ["0%", "7%", "0%"] },
    duration: 34,
  },
];

/** Warm glow rising from the bottom of the footer: blurred, slowly drifting, with film grain. */
export function FooterAura() {
  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 opacity-90">
          {blobs.map((blob) => (
            <motion.i
              key={blob.className}
              animate={blob.drift}
              transition={{
                duration: blob.duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              // Soft-edged gradient instead of a blur filter: same look, and moving
              // it costs the browser almost nothing
              style={{
                backgroundImage: `radial-gradient(closest-side, ${blob.color} 0%, ${blob.color}b3 38%, ${blob.color}40 70%, transparent 100%)`,
              }}
              className={`absolute block scale-[1.5] will-change-transform ${blob.className}`}
            />
          ))}
        </div>
        {/* Keeps the top dark, so the glow reads as coming from below */}
        <div className="absolute inset-x-0 top-0 h-2/3 bg-gradient-to-b from-espresso via-espresso/70 to-transparent" />
        <div
          style={{ backgroundImage: grain }}
          className="absolute inset-0 opacity-[0.18] mix-blend-overlay"
        />
      </div>
    </MotionConfig>
  );
}
