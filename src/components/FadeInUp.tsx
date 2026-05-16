import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { fadeInUpTransition, fadeInUpVariants, fadeInUpViewport } from "@/lib/motion";

type FadeInUpProps = HTMLMotionProps<"section"> & {
  children: ReactNode;
  as?: "section" | "footer";
};

export function FadeInUp({ as = "section", children, ...props }: FadeInUpProps) {
  const Component = as === "footer" ? motion.footer : motion.section;

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={fadeInUpViewport}
      variants={fadeInUpVariants}
      transition={fadeInUpTransition}
      {...props}
    >
      {children}
    </Component>
  );
}
