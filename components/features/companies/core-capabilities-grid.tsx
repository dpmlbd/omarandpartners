"use client";

import {
  RiDraftLine,
  RiBuilding2Line,
  RiLayoutMasonryLine,
  RiClipboardLine,
  RiShieldCheckLine,
} from "@remixicon/react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import type { DivisionCapability } from "@/static-data/divisions";

const CAPABILITY_ICONS = [
  RiDraftLine,
  RiBuilding2Line,
  RiLayoutMasonryLine,
  RiClipboardLine,
  RiShieldCheckLine,
];

interface CoreCapabilitiesGridProps {
  capabilities: DivisionCapability[];
}

export function CoreCapabilitiesGrid({ capabilities }: CoreCapabilitiesGridProps) {
  const topRow = capabilities.slice(0, 2);
  const bottomRow = capabilities.slice(2);

  const renderCard = (cap: DivisionCapability, index: number) => {
    const Icon = CAPABILITY_ICONS[index % CAPABILITY_ICONS.length];

    return (
      <ScrollReveal key={cap.id} delay={index * 0.08} className="h-full">
        <div className="group relative flex flex-col justify-between p-7 md:p-9 bg-background border border-border border-t-2 border-t-border hover:border-primary/40 hover:border-t-primary hover:bg-secondary/15 transition-all duration-300 h-full overflow-hidden">
          {/* Oversized decorative watermark number */}
          <span
            className="pointer-events-none select-none absolute -top-3 right-5 font-heading text-7xl font-bold text-foreground/[0.04] group-hover:text-primary/10 transition-colors duration-300 leading-none"
            aria-hidden="true"
          >
            {cap.id}
          </span>

          <div className="relative z-10 flex flex-col gap-5">
            {/* Icon + Phase tag */}
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 border border-border flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300">
                <Icon size={18} />
              </div>
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-primary font-semibold">
                Phase {cap.id}
              </span>
            </div>

            {/* Title & Description */}
            <div className="flex flex-col gap-2.5">
              <h3 className="font-heading text-xl font-semibold uppercase tracking-tight text-foreground group-hover:text-primary transition-colors duration-300">
                {cap.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed text-justify">
                {cap.desc}
              </p>
            </div>
          </div>

          {/* Bottom lifecycle indicator */}
          <div className="relative z-10 pt-5 mt-7 border-t border-border/60 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span>Lifecycle Stage</span>
            <span className="text-foreground font-medium">
              {cap.id} / 0{capabilities.length}
            </span>
          </div>
        </div>
      </ScrollReveal>
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {topRow.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topRow.map((cap, idx) => renderCard(cap, idx))}
        </div>
      )}
      {bottomRow.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bottomRow.map((cap, idx) => renderCard(cap, idx + topRow.length))}
        </div>
      )}
    </div>
  );
}
