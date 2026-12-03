import type { Transition, Variants } from "framer-motion";

export const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const APPLE_SPRING: Transition = {
  type: "spring",
  stiffness: 80,
  damping: 20,
  mass: 0.9,
};

export const APPLE_VIEWPORT = {
  once: false,
  amount: 0.2,
} as const;

export const unblurRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
    filter: "blur(10px)",
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 80,
      damping: 20,
      delay,
    },
  }),
};

export const headlineRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 36,
    filter: "blur(10px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: APPLE_EASE,
    },
  },
};
