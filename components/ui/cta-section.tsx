"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "./scroll-reveal";
import { RiArrowRightLine } from "@remixicon/react";

interface CTASectionProps {
  title: string;
  subtitle?: string;
  href: string;
  buttonText: string;
  index?: string;
  className?: string;
  dark?: boolean;
  children?: ReactNode;
}

export function CTASection({
  title,
  subtitle,
  href,
  buttonText,
  index,
  className,
  dark = false,
  children,
}: CTASectionProps) {
  return (
    <section
      className={cn(
        "py-24 md:py-36",
        dark ? "bg-foreground text-background" : "bg-secondary/20",
        className
      )}
    >
      <div className="container mx-auto px-6 md:px-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className={cn("flex-1", index && "grid grid-cols-1 md:grid-cols-[auto_1fr] gap-x-4 gap-y-3 items-start")}>
            {index && (
              <div className="flex flex-row md:flex-col items-center md:items-start gap-3 shrink-0 md:pt-1">
                <span className={cn("font-mono text-xs tracking-widest", dark ? "text-background" : "text-muted-foreground")}>
                  {index}
                </span>
                <span className={cn("w-12 h-[1px] md:w-[1px] md:h-12", dark ? "bg-background/25" : "bg-border")} />
              </div>
            )}
            <div>
              <ScrollReveal>
                <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tighter uppercase mb-4 max-w-3xl leading-[1.02]">
                  {title}
                </h2>
                {subtitle && (
                  <p className={cn("text-[15px] font-light leading-relaxed max-w-xl", dark ? "text-background" : "text-muted-foreground")}>
                    {subtitle}
                  </p>
                )}
              </ScrollReveal>
            </div>
          </div>
          <div className="flex justify-start md:justify-end shrink-0">
            <ScrollReveal delay={0.2}>
              <Link
                href={href}
                className={cn(
                  "inline-flex items-center gap-3 px-6 py-4 text-xs uppercase tracking-widest hover:bg-primary hover:border-primary transition-all duration-300 group",
                  dark
                    ? "border border-background/20 text-background hover:bg-primary hover:border-primary"
                    : "bg-foreground text-background hover:bg-primary"
                )}
              >
                {buttonText} <RiArrowRightLine size={13} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </ScrollReveal>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
