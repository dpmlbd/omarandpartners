"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ParallaxLayer } from "@/components/ui/parallax-layer";
import type { WhyItem } from "@/static-data/landing";

interface OnpAdvantageShowcaseProps {
  items: WhyItem[];
}

export function OnpAdvantageShowcase({ items }: OnpAdvantageShowcaseProps) {
  return (
    <div className="flex flex-col gap-6">
      {items.map((item, i) => {
        const isReversed = i % 2 === 1;

        return (
          <ScrollReveal
            key={item.title || i}
            delay={i * 0.1}
            direction={isReversed ? "right" : "left"}
          >
            <div className="group grid grid-cols-1 lg:grid-cols-12 border border-border bg-background overflow-hidden hover:border-primary/50 transition-colors duration-500">
              {/* Image Side */}
              <div
                className={`relative lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:min-h-[300px] overflow-hidden bg-secondary ${
                  isReversed ? "lg:order-2 lg:border-l" : "lg:order-1 lg:border-r"
                } border-border`}
              >
                {item.image && (
                  <ParallaxLayer offset={18} className="absolute inset-x-0 -top-[8%] h-[116%]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                    />
                  </ParallaxLayer>
                )}
                <div className="absolute top-4 left-4 z-10 font-mono text-xs bg-background/90 backdrop-blur-sm text-foreground px-3 py-1 border border-border">
                  0{i + 1}
                </div>
              </div>

              {/* Content Side */}
              <div
                className={`lg:col-span-7 flex flex-col justify-between p-8 md:p-10 lg:p-12 border-t lg:border-t-0 border-border bg-background group-hover:bg-secondary/15 transition-colors duration-500 ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 border border-border flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300">
                      {item.icon}
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                      {item.shortDesc}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl md:text-3xl font-semibold uppercase tracking-tight text-foreground">
                    {item.title}
                  </h3>

                  <p className="text-muted-foreground text-[15px] font-light leading-relaxed text-justify">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 mt-8 border-t border-border/60 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-muted-foreground">
                  <span>Pillar 0{i + 1}</span>
                  <span>ONP Standard</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
