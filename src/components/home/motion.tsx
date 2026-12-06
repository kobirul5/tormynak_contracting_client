"use client";

import type { ReactNode } from "react";
import { MotionConfig, type Variants } from "motion/react";

export const EASE_ARCHITECTURAL = [0.22, 1, 0.36, 1] as const;

export const SECTION_VIEWPORT = {
  once: true,
  amount: 0.14,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE_ARCHITECTURAL },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: EASE_ARCHITECTURAL },
  },
};

export const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.85, ease: EASE_ARCHITECTURAL },
  },
};

export function staggerGroup(staggerChildren = 0.08, delayChildren = 0.05): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
