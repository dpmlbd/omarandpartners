"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "./scroll-reveal";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  index?: string;
  className?: string;
  children?: ReactNode;
}

export function SectionHeader({
  title,
  subtitle,
  align = "left",
  index,
  className,
  children,
}: SectionHeaderProps) {
  if (index) {
    return (
      <ScrollReveal>
        <div
          className={cn(
            "flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-16",
            className
          )}
        >
          <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-x-4 gap-y-3">
            <div className="flex flex-row md:flex-col items-center md:items-start gap-3 shrink-0">
              <span className="font-mono text-xs text-muted-foreground tracking-widest">{index}</span>
              <span className="w-12 h-[1px] md:w-[1px] md:h-12 bg-border" />
            </div>
            <h2 className="md:self-end font-heading text-3xl md:text-5xl font-semibold tracking-tighter uppercase leading-none">
              {title}
            </h2>
            {subtitle && (
              <p className="md:col-start-2 text-muted-foreground text-[15px] max-w-2xl leading-relaxed">{subtitle}</p>
            )}
          </div>
          {children && (
            <div className="hidden md:flex justify-end shrink-0">
              {children}
            </div>
          )}
        </div>
      </ScrollReveal>
    );
  }

  return (
    <ScrollReveal>
      <div
        className={cn(
          "flex flex-col mb-16",
          align === "center" && "items-center text-center",
          align === "right" && "items-end text-right",
          align === "left" && "items-start text-left",
          className
        )}
      >
        <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tighter uppercase relative">
          {title}
          <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary hidden md:block rounded-full" />
        </h2>
        {subtitle && (
          <p className="mt-4 text-muted-foreground text-lg md:text-xl font-light max-w-2xl">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </ScrollReveal>
  );
}
