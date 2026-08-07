"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

/**
 * The site's signature element: raw, scattered numbers settle into a clean
 * bar chart on load — a literal picture of what Oscar does for his learners.
 * Plays once, then stays in its resolved "clean" state. No loop, no repeat.
 */

const RAW_CHIPS = [
  { value: "104", offsetY: -4, rotate: -7 },
  { value: "37", offsetY: 16, rotate: 5 },
  { value: "9,2", offsetY: -10, rotate: 8 },
  { value: "512", offsetY: 22, rotate: -9 },
  { value: "88", offsetY: 4, rotate: 4 },
  { value: "3", offsetY: -14, rotate: -5 },
  { value: "241", offsetY: 12, rotate: 6 },
];

const BAR_VALUES = [32, 58, 41, 76, 64, 89, 100];
const MAX_BAR_HEIGHT = 168;

const container: Variants = {
  raw: {},
  clean: {
    transition: { staggerChildren: 0.045, delayChildren: 0.35 },
  },
};

const chipVariants: Variants = {
  raw: { opacity: 1, y: 0, rotate: 0 },
  clean: {
    opacity: 0,
    y: -10,
    rotate: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const barVariants: Variants = {
  raw: { scaleY: 0 },
  clean: {
    scaleY: 1,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const scanVariants: Variants = {
  raw: { opacity: 0, left: "0%" },
  clean: {
    opacity: [0, 1, 1, 0],
    left: ["0%", "0%", "100%", "100%"],
    transition: { duration: 1.1, delay: 0.35, times: [0, 0.08, 0.85, 1] },
  },
};

export function DataRevealChart() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative w-full border border-ligne bg-white/60 p-6 sm:p-8">
      <motion.div
        className="relative flex h-[220px] items-end gap-2 sm:gap-3"
        variants={container}
        initial={reduceMotion ? "clean" : "raw"}
        animate="clean"
      >
        {BAR_VALUES.map((value, i) => {
          const chip = RAW_CHIPS[i];
          const isHighlight = i === BAR_VALUES.length - 1;
          return (
            <div
              key={i}
              className="relative flex h-full flex-1 flex-col items-center justify-end"
            >
              <motion.span
                aria-hidden
                variants={chipVariants}
                style={{ transform: `translateY(${chip.offsetY}px) rotate(${chip.rotate}deg)` }}
                className="absolute top-2 rounded-sm border border-ligne bg-papier px-1.5 py-0.5 font-mono text-[10px] text-ardoise sm:text-xs"
              >
                {chip.value}
              </motion.span>
              <motion.div
                variants={barVariants}
                style={{
                  height: `${(value / 100) * MAX_BAR_HEIGHT}px`,
                  transformOrigin: "bottom",
                }}
                className={
                  isHighlight
                    ? "w-full max-w-[28px] rounded-t-sm bg-terracotta"
                    : "w-full max-w-[28px] rounded-t-sm bg-encre/80"
                }
              />
            </div>
          );
        })}

        {!reduceMotion && (
          <motion.div
            aria-hidden
            variants={scanVariants}
            className="pointer-events-none absolute inset-y-0 w-px bg-terracotta"
          />
        )}
      </motion.div>
      <div className="mt-4 h-px w-full bg-ligne" aria-hidden />
    </div>
  );
}
