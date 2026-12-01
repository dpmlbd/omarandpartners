"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface HighlighterProps {
  children: React.ReactNode;
  action?: "highlight" | "underline" | "box" | "circle" | "strike-through" | "crossed-off" | "bracket";
  color?: string;
  strokeWidth?: number;
  animationDuration?: number;
  iterations?: number;
  padding?: number | [number, number] | [number, number, number, number];
  multiline?: boolean;
  className?: string;
  delay?: number;
}

function resolvePadding(padding: HighlighterProps["padding"]) {
  if (typeof padding === "number") {
    return { top: padding, right: padding, bottom: padding, left: padding };
  }
  if (Array.isArray(padding) && padding.length === 2) {
    return { top: padding[0], right: padding[1], bottom: padding[0], left: padding[1] };
  }
  if (Array.isArray(padding) && padding.length === 4) {
    return { top: padding[0], right: padding[1], bottom: padding[2], left: padding[3] };
  }
  return { top: 2, right: 6, bottom: 2, left: 6 };
}

export function Highlighter({
  children,
  action = "highlight",
  color = "rgba(16, 185, 129, 0.35)",
  strokeWidth = 2,
  animationDuration = 700,
  padding = [2, 6],
  className,
  delay = 500,
}: HighlighterProps) {
  const pad = resolvePadding(padding);
  const transition = {
    duration: animationDuration / 1000,
    delay: delay / 1000,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <span className={cn("relative inline-block", className)}>
      {action === "underline" ? (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={transition}
          className="pointer-events-none absolute z-0"
          style={{
            left: -pad.left,
            right: -pad.right,
            bottom: -Math.max(pad.bottom, 2),
            height: strokeWidth,
            backgroundColor: color,
            originX: 0,
          }}
        />
      ) : (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={transition}
          className="pointer-events-none absolute z-0 rounded-[2px]"
          style={{
            top: -pad.top,
            right: -pad.right,
            bottom: -pad.bottom,
            left: -pad.left,
            backgroundColor: color,
            originX: 0,
          }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </span>
  );
}
