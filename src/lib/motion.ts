import type { Transition, Variants } from "framer-motion";

/** Matches @keyframes fadeUp in styles.css */
export const fadeInUpEase = [0.16, 1, 0.3, 1] as const;

export const fadeInUpTransition: Transition = {
  duration: 1,
  ease: fadeInUpEase,
};

export const fadeInUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const fadeInUpViewport = { once: true, amount: 0.15 } as const;
