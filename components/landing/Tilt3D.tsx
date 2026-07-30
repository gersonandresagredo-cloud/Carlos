"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

/** Card that tilts in 3D toward the cursor on hover, snapping back on leave. */
export function Tilt3D({
  children,
  style,
  className,
}: {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const b = ref.current.getBoundingClientRect();
    const px = (e.clientX - b.left) / b.width - 0.5;
    const py = (e.clientY - b.top) / b.height - 0.5;
    ref.current.style.transition = "transform .08s linear";
    ref.current.style.transform = `perspective(900px) rotateX(${(-py * 9).toFixed(2)}deg) rotateY(${(px * 11).toFixed(2)}deg) translateY(-4px)`;
  };
  const onMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transition = "transform .5s cubic-bezier(.4,0,.2,1)";
    ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";
  };

  return (
    <div
      ref={ref}
      data-tilt3d=""
      className={className}
      style={style}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </div>
  );
}
