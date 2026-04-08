"use client";

import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode } from "react";

type MotionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "left" | "right" | "up";
};

export function MotionReveal({ children, className = "", delay = 0, direction = "up" }: MotionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialByDirection = {
    left: { opacity: 0, x: -28, y: 0 },
    right: { opacity: 0, x: 28, y: 0 },
    up: { opacity: 0, x: 0, y: 22 },
  } as const;

  return (
    <motion.div
      className={className}
      initial={initialByDirection[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
