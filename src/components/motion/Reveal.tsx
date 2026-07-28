"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds to delay the animation start — use to stagger a list of items. */
  delay?: number;
  /** Pixels the element travels while fading in. */
  y?: number;
}

/**
 * Fades and slides content in on mount, with an optional stagger delay.
 *
 * This deliberately animates on mount rather than via `whileInView` /
 * IntersectionObserver: with many sibling Reveal instances mounting at once
 * (card grids, lists), the scroll-triggered variant proved unreliable in
 * practice — most siblings would stay stuck at opacity 0 indefinitely even
 * though they were already within the viewport. Mount-triggered animation
 * has no such failure mode and still reads as a "reveal" for content near
 * the top of a page, which covers the vast majority of usage here.
 */
export function Reveal({ children, className, delay = 0, y = 24 }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
}
