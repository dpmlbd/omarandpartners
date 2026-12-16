"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { RiArrowRightUpLine, RiMapPinLine } from "@remixicon/react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ParallaxLayer } from "@/components/ui/parallax-layer";
import type { PublicLandingProject } from "@/lib/public/projects";

interface SelectedWorksShowcaseProps {
  projects: PublicLandingProject[];
}

export function SelectedWorksShowcase({ projects }: SelectedWorksShowcaseProps) {
  if (projects.length === 0) return null;

  const [featured, ...rest] = projects;

  return (
    <div className="flex flex-col gap-8">
      {/* ── Featured Lead Commission ───────────────────────────────── */}
      <ScrollReveal>
        <Link
          href={featured.href}
          className="group grid grid-cols-1 lg:grid-cols-12 border border-border bg-background overflow-hidden hover:border-primary/60 transition-colors duration-500"
        >
          {/* Image */}
          <div className="relative lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-secondary">
            <ParallaxLayer offset={18} className="absolute inset-x-0 -top-[8%] h-[116%]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                priority
              />
            </ParallaxLayer>
            <div className="absolute top-5 left-5 z-10 font-mono text-xs uppercase tracking-widest bg-background/90 backdrop-blur-sm text-foreground px-3 py-1 border border-border">
              01 &middot; Featured
            </div>
          </div>

          {/* Editorial Details Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 md:p-10 lg:p-12 border-t lg:border-t-0 lg:border-l border-border bg-background group-hover:bg-secondary/15 transition-colors duration-500">
            <div className="flex flex-col gap-4">
              <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">
                {featured.category}
              </span>
              <h3 className="font-heading text-2xl md:text-4xl font-semibold tracking-tight uppercase leading-[1.08] text-foreground group-hover:text-primary transition-colors duration-300">
                {featured.title}
              </h3>
              {featured.location && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <RiMapPinLine size={15} className="text-primary shrink-0" />
                  <span>{featured.location}</span>
                </div>
              )}
            </div>

            <div className="pt-8 mt-8 border-t border-border flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-foreground group-hover:text-primary transition-colors">
                View Project
              </span>
              <span className="w-10 h-10 border border-border flex items-center justify-center text-foreground group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-all duration-300">
                <RiArrowRightUpLine
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </div>
          </div>
        </Link>
      </ScrollReveal>

      {/* ── Secondary Commissions Grid ─────────────────────────────── */}
      {rest.length > 0 && (
        <div
          className={`grid grid-cols-1 ${
            rest.length === 1
              ? "md:grid-cols-1"
              : rest.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-3"
          } gap-6`}
        >
          {rest.map((project, idx) => (
            <ScrollReveal key={project.id || idx} delay={(idx + 1) * 0.1} className="h-full">
              <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3 }} className="h-full">
                <Link
                  href={project.href}
                  className="group flex flex-col h-full border border-border bg-background overflow-hidden hover:border-primary/60 transition-colors duration-300"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4 font-mono text-xs bg-background/90 backdrop-blur-sm text-foreground px-2.5 py-1 border border-border">
                      0{idx + 2}
                    </div>
                  </div>

                  {/* Clean Metadata Footer */}
                  <div className="flex flex-col justify-between flex-1 p-6 border-t border-border bg-background group-hover:bg-secondary/15 transition-colors duration-300">
                    <div>
                      <span className="text-xs uppercase tracking-widest text-primary font-semibold block mb-1.5">
                        {project.category}
                      </span>
                      <h3 className="font-heading text-xl font-medium tracking-tight uppercase text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between pt-4 mt-5 border-t border-border/60">
                      <span className="text-sm text-muted-foreground flex items-center gap-1.5 truncate">
                        {project.location && (
                          <>
                            <RiMapPinLine size={13} className="text-primary shrink-0" />
                            <span className="truncate">{project.location}</span>
                          </>
                        )}
                      </span>
                      <RiArrowRightUpLine
                        size={16}
                        className="text-foreground group-hover:text-primary shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </Link>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      )}
    </div>
  );
}
