"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** 0-4: delays how far into the viewport the element must be before it starts settling in. */
  stagger?: number;
  /** Adds a subtle 3D rotateX tied to the same scroll progress (cinematic paragraphs). */
  tilt?: boolean;
};

/**
 * Fades an element in as it enters the viewport and back out as it leaves,
 * in both scroll directions — the Apple-style "bidirectional reveal" from
 * the original design, ported to Framer Motion's real scroll progress
 * instead of one-shot whileInView.
 */
export function Reveal({ children, className, style, stagger = 0, tilt = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 96%", "end 8%"] });

  const shift = Math.min(stagger, 4) * 0.035;
  const inStart = Math.min(0.02 + shift, 0.42);
  const inEnd = Math.min(inStart + 0.26, 0.78);
  const outStart = 0.84;
  const outEnd = 0.99;

  const opacity = useTransform(
    scrollYProgress,
    [0, inStart, inEnd, outStart, outEnd, 1],
    [0, 0, 1, 1, 0, 0]
  );
  const y = useTransform(scrollYProgress, [0, inEnd, outStart, 1], [46, 0, 0, -26]);
  const scale = useTransform(scrollYProgress, [0, inEnd, outStart, 1], [0.94, 1, 1, 0.96]);
  const rotateX = useTransform(scrollYProgress, [0, inEnd, outStart, 1], [tilt ? 8 : 0, 0, 0, tilt ? -6 : 0]);

  if (reduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ ...style, opacity, y, scale, rotateX, transformPerspective: tilt ? 1200 : undefined }}
    >
      {children}
    </motion.div>
  );
}
