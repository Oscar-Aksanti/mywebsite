"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";

const INTERVAL_MS = 4000;

/**
 * Cycles through 2-3 headline variants, each targeting a different audience.
 * A single moment of restraint-breaking motion, justified by content (not
 * decoration) — three real messages, not one message animated for effect.
 */
export function RotatingTagline({
  taglines,
  className,
}: {
  taglines: string[];
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduceMotion || paused || taglines.length <= 1) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % taglines.length),
      INTERVAL_MS,
    );
    return () => clearInterval(id);
  }, [reduceMotion, paused, taglines.length]);

  return (
    <h1
      aria-live="off"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={clsx("overflow-hidden", className)}
    >
      {reduceMotion ? (
        <span>{taglines[0]}</span>
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={index}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="block"
          >
            {taglines[index]}
          </motion.span>
        </AnimatePresence>
      )}
    </h1>
  );
}
