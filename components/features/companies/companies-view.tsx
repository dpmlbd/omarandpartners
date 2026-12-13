"use client";

import { useState, useId } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import { GalleryGrid } from "@/components/ui/gallery-grid";
import { CTASection } from "@/components/ui/cta-section";
import { ServicesBentoGrid } from "@/components/ui/services-bento-grid";
import { EcosystemDiagram } from "@/components/features/landing/ecosystem-diagram";
import { RiArrowRightUpLine, RiTimeLine } from "@remixicon/react";
import {
  companiesServices as services,
  engagementFramework,
} from "@/static-data/companies";
import { siteConfig } from "@/config/site";
import type { PublicCompanyGalleryItem } from "@/lib/public/projects";

const comp1 = siteConfig.companies[1];
const comp2 = siteConfig.companies[2];

const DIVISION_ACCENTS: Record<string, string> = {
  "/kolpoporishor": "#407CBE",
  "/kolpokowsol": "#E07633",
  "/inex": "#4338CA",
};

const operatingDivisions = siteConfig.companies.slice(1).map((c) => ({
  ...c,
  accent: DIVISION_ACCENTS[c.href] || "#49735D",
}));

export function CompaniesView({
  initialGallery = [],
}: {
  initialGallery?: PublicCompanyGalleryItem[];
}) {
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const svgId = useId();
  const leftClipId = `onp-left-${svgId}`;
  const rightClipId = `onp-right-${svgId}`;
  const cutoutMaskId = `onp-cutout-${svgId}`;

  const activeDivision = operatingDivisions.find((d) => d.href === hoveredHref);
  const activeLogoColor = activeDivision?.accent || "#49735D";

  return (
    <div className="flex flex-col w-full overflow-hidden">

      {/* ── KINETIC ARCHITECTURAL EMBLEM HERO ── */}
      <section className="relative w-full min-h-[calc(100dvh-6rem)] flex items-center justify-center bg-background text-foreground border-b border-border overflow-hidden px-6 md:px-14 py-12 md:py-16">
        <div className="w-full max-w-3xl mx-auto flex flex-col items-center text-center">

          {/* 1. Logo on top */}
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 mb-8 sm:mb-10 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1966 1860"
              className="w-full h-full overflow-visible"
              role="img"
              aria-label="Omar & Partners Architectural Emblem"
            >
              <defs>
                <clipPath id={leftClipId}>
                  <rect x="0" y="0" width="935" height="1860" />
                </clipPath>
                <clipPath id={rightClipId}>
                  <rect x="1030" y="0" width="936" height="1860" />
                </clipPath>
                <mask
                  id={cutoutMaskId}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="1966"
                  height="1860"
                >
                  <rect x="0" y="0" width="1966" height="1860" fill="#FFFFFF" />
                  <path d="M1123 932 H1953 A970 920 0 0 1 1123 1840 Z" fill="#000000" />
                </mask>
              </defs>

              <motion.g
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <ellipse
                  cx="983"
                  cy="930"
                  rx="983"
                  ry="930"
                  fill="#49735D"
                  clipPath={`url(#${leftClipId})`}
                />
              </motion.g>

              <motion.g
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: hoveredHref ? 14 : 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                clipPath={`url(#${rightClipId})`}
              >
                <ellipse
                  cx="983"
                  cy="930"
                  rx="983"
                  ry="930"
                  mask={`url(#${cutoutMaskId})`}
                  style={{
                    fill: activeLogoColor,
                    transition: "fill 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
              </motion.g>
            </svg>
          </div>

          {/* 2. Text */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading font-bold leading-[0.9] tracking-tighter uppercase text-primary"
            style={{ fontSize: "clamp(2.2rem, 6vw, 5.25rem)" }}
          >
            Omar &amp; Partners
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-muted-foreground text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-xl"
          >
            Autonomous yet deeply synchronized operating entities unified under one holding vision — bridging master architecture, engineering, and bespoke interiors.
          </motion.p>

          {/* 3. Dot-separated interactive buttons (hover shifts logo color) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onMouseLeave={() => setHoveredHref(null)}
            className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
          >
            {operatingDivisions.map((division, idx) => {
              const isHovered = hoveredHref === division.href;
              return (
                <span key={division.href} className="inline-flex items-center gap-4">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-border"
                    />
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredHref(division.href)}
                    onFocus={() => setHoveredHref(division.href)}
                    onBlur={() => setHoveredHref(null)}
                    style={isHovered ? { color: division.accent } : undefined}
                    className="font-mono text-xs sm:text-[13px] uppercase tracking-[0.22em] text-muted-foreground transition-colors duration-300 cursor-default py-1"
                  >
                    {division.name}
                  </button>
                </span>
              );
            })}
          </motion.div>

        </div>
      </section>

      <section id="ecosystem" className="py-24 md:py-36 border-b border-border scroll-mt-24">
        <div className="container mx-auto px-6 md:px-14">
          <SectionHeader index="01" title="Our Ecosystem" subtitle="Specialized entities under one unified vision of excellence." />
          <EcosystemDiagram />
        </div>
      </section>

      <section id="services" className="py-24 md:py-36 border-b border-border bg-secondary/10 scroll-mt-24">
        <div className="container mx-auto px-6 md:px-14">
          <SectionHeader index="02" title="Services Overview" subtitle={`A comprehensive range of services across ${comp1?.description?.toLowerCase() || "consultancy"} and ${comp2?.description?.toLowerCase() || "consultancy & construction"} — all under one roof.`} />
          <ServicesBentoGrid services={services} />
        </div>
      </section>

      <section id="works" className="py-24 md:py-36 border-b border-border scroll-mt-24">
        <div className="container mx-auto px-6 md:px-14">
          <SectionHeader index="03" title="Selected Works" subtitle={`A curated showcase across ${comp1?.description?.toLowerCase() || "consultancy"} and ${comp2?.description?.toLowerCase() || "consultancy & construction"}.`} />
          {initialGallery.length === 0 ? (
            <div className="border border-border bg-card/20 p-12 md:p-16 flex flex-col items-center justify-center text-center mt-12">
              <div className="w-12 h-12 rounded-full border border-border bg-secondary/50 flex items-center justify-center text-muted-foreground mb-4">
                <RiTimeLine size={20} className="text-primary" />
              </div>
              <span className="font-mono text-[10px] tracking-widest uppercase text-primary mb-2">
                Portfolio Showcase
              </span>
              <h3 className="font-heading text-2xl md:text-3xl font-medium tracking-tight mb-2">
                Selected Works Coming Soon
              </h3>
              <p className="text-muted-foreground text-xs md:text-sm font-light max-w-md leading-relaxed">
                Our portfolio of architectural and construction commissions across companies is currently being curated.
              </p>
            </div>
          ) : (
            <div className="mt-12">
              <GalleryGrid items={initialGallery} />
            </div>
          )}
        </div>
      </section>

      {/* ── REDESIGNED ENGAGEMENT SPECIFICATION FRAMEWORK ── */}
      <section id="engagement" className="py-24 md:py-36 border-b border-border bg-secondary/10">
        <div className="container mx-auto px-6 md:px-14">
          <SectionHeader
            index="04"
            title="Engagement Models"
            subtitle="Structured delivery frameworks calibrated for independent agility or unified group execution."
          />

          {/* Ledger Technical Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mt-12 border-b border-border text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Specification Ledger // Delivery Protocols</span>
            </div>
            <span>[Framework Tiers 01 - 03 &middot; Active]</span>
          </div>

          {/* Monolithic Horizontal Specification Slabs */}
          <div className="flex flex-col gap-6 mt-6">
            {engagementFramework.map((model) => (
              <div
                key={model.index}
                className={`relative group p-6 sm:p-8 md:p-10 border transition-all duration-500 ${model.highlight
                    ? "bg-foreground text-background border-primary shadow-xl"
                    : "bg-background border-border hover:border-primary/50"
                  }`}
              >
                {/* Corner Crosshair Accent */}
                <span className={`absolute top-3 right-3 font-mono text-[10px] ${model.highlight ? "text-primary" : "text-muted-foreground/40 group-hover:text-primary"} transition-colors`}>
                  +
                </span>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                  {/* Left Column: Index, Mode & Title */}
                  <div className="lg:col-span-4 flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-xl sm:text-2xl font-bold ${model.highlight ? "text-primary" : "text-foreground"}`}>
                        {model.index}
                      </span>
                      <span className="h-4 w-[1px] bg-border" />
                      <span className={`font-mono text-[10px] uppercase tracking-widest ${model.highlight ? "text-primary font-medium" : "text-muted-foreground"}`}>
                        {model.tag}
                      </span>
                    </div>

                    <h3 className={`font-heading text-2xl sm:text-3xl font-semibold uppercase tracking-tight mt-1 ${model.highlight ? "text-background" : "text-foreground"}`}>
                      {model.title}
                    </h3>

                    <span className={`font-mono text-xs uppercase tracking-widest px-2.5 py-1 border inline-block w-fit mt-1 ${model.highlight
                        ? "border-primary/40 bg-primary/10 text-primary"
                        : "border-border bg-secondary/30 text-muted-foreground"
                      }`}>
                      {model.scope}
                    </span>

                    <p className={`text-sm font-light leading-relaxed mt-2 text-justify ${model.highlight ? "text-background/85" : "text-muted-foreground"}`}>
                      {model.summary}
                    </p>
                  </div>

                  {/* Center Column: 3-Parameter Technical Specification Grid */}
                  <div className="lg:col-span-5 flex flex-col gap-3 py-1 border-t lg:border-t-0 lg:border-l border-border/40 lg:pl-8">
                    {model.parameters.map((param, pIdx) => (
                      <div key={pIdx} className="flex flex-col gap-0.5">
                        <span className={`font-mono text-xs uppercase tracking-widest ${model.highlight ? "text-primary" : "text-muted-foreground"}`}>
                          [{param.label}]
                        </span>
                        <span className={`text-sm font-light leading-snug ${model.highlight ? "text-background/90" : "text-foreground/90"}`}>
                          {param.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Right Column: Editorial Inline Action Link */}
                  <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-between lg:justify-center h-full pt-4 lg:pt-0 border-t lg:border-t-0 border-border/40">
                    <Link
                      href="/contact"
                      className={`group/link inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest transition-all duration-300 ${model.highlight
                          ? "text-primary hover:text-white"
                          : "text-foreground hover:text-primary"
                        }`}
                    >
                      <span className="font-medium">{model.cta}</span>
                      <RiArrowRightUpLine size={16} className="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Let&apos;s build something together" href="/contact" buttonText="Get in Touch" />

    </div>
  );
}
