"use client";

import { type CSSProperties, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

/** Horizontal photo row that drifts opposite the page scroll — direction set by `speed`'s sign. */
export function DriftRow({
  children,
  speed,
  style,
}: {
  children: ReactNode;
  speed: number;
  style?: CSSProperties;
}) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, (v) => v * speed);

  if (reduced) {
    return (
      <div style={{ display: "flex", gap: 16, width: "max-content", margin: "0 auto", ...style }}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      style={{ display: "flex", gap: 16, width: "max-content", margin: "0 auto", x, ...style }}
    >
      {children}
    </motion.div>
  );
}
