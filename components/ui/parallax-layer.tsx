"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

interface ParallaxLayerProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Applies smooth scroll-linked vertical parallax to its children.
 */
export function ParallaxLayer({
  children,
  offset = 30,
  className,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.2 });

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div style={{ y }} className="relative w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Fixed top scroll-progress hairline indicator.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-primary origin-left z-[60] pointer-events-none"
      aria-hidden="true"
    />
  );
}
