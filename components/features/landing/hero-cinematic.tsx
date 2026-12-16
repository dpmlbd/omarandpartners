"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { RiArrowDownLine, RiArrowRightLine } from "@remixicon/react";

interface HeroSlide {
  src: string;
  label: string;
  tag: string;
}

interface HeroCinematicProps {
  slides: HeroSlide[];
}

const SLIDE_DWELL_MS = 6000; // visible dwell duration per slide (6s)
const SLIDE_TRANSITION_MS = 1400; // smooth right-to-left slide duration (1.4s)

export function HeroCinematic({ slides }: HeroCinematicProps) {
  const slideCount = slides.length;
  const extendedSlides = slideCount > 1 ? [...slides, slides[0]] : slides;

  const [trackIndex, setTrackIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const activeSlide = slideCount > 0 ? trackIndex % slideCount : 0;

  // Parallax: shift the hero images down slightly as user scrolls
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  // Handle seamless wrap-around from cloned last slide back to index 0
  useEffect(() => {
    if (slideCount <= 1) return;

    if (trackIndex === slideCount) {
      const resetTimer = setTimeout(() => {
        setIsTransitioning(false);
        setTrackIndex(0);
      }, SLIDE_TRANSITION_MS);
      return () => clearTimeout(resetTimer);
    }

    if (!isTransitioning) {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [trackIndex, slideCount, isTransitioning]);

  // Steady autoplay timer (never blocked by mouse hovering)
  useEffect(() => {
    if (!isAutoPlaying || slideCount <= 1 || trackIndex >= slideCount) return;

    const delay =
      trackIndex === 0
        ? SLIDE_DWELL_MS
        : SLIDE_DWELL_MS + SLIDE_TRANSITION_MS;

    const timer = setTimeout(() => {
      setIsTransitioning(true);
      setTrackIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [isAutoPlaying, trackIndex, slideCount]);

  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    };
  }, []);

  const goToSlide = (i: number) => {
    setIsAutoPlaying(false);
    setIsTransitioning(true);
    setTrackIndex(i);
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: "100vh", minHeight: "700px" }}
    >
      {/* ── Preloaded Horizontal Carousel Track (Right-to-Left Glide) ── */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: parallaxY }}
      >
        <div
          className="flex h-full w-full"
          style={{
            transform: `translate3d(-${trackIndex * 100}%, 0, 0)`,
            transition: isTransitioning
              ? `transform ${SLIDE_TRANSITION_MS}ms cubic-bezier(0.65, 0, 0.35, 1)`
              : "none",
          }}
        >
          {extendedSlides.map((slide, idx) => (
            <div
              key={`${slide.src}-${idx}`}
              className="relative h-full w-full shrink-0"
            >
              <Image
                src={slide.src}
                alt={slide.label}
                fill
                className="object-cover"
                priority
                loading="eager"
                sizes="100vw"
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Center Content ───────────────────────────────────────────── */}
      <div className="relative z-10 h-full flex flex-col justify-center items-start container mx-auto px-6 md:px-14 drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
        {/* Main Heading */}
        <div className="overflow-hidden pr-4 sm:pr-8 pb-2">
          <motion.h1
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading font-bold leading-[0.92] tracking-tighter uppercase text-white"
            style={{ fontSize: "clamp(3rem, 8vw, 8rem)" }}
          >
            Omar
          </motion.h1>
        </div>
        <div className="overflow-hidden pr-4 sm:pr-8 pb-2">
          <motion.h1
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading font-bold leading-[0.92] tracking-tighter uppercase text-white flex items-baseline gap-4"
            style={{ fontSize: "clamp(3rem, 8vw, 8rem)" }}
          >
            <span className="text-primary">&amp;</span>
            <span className="pr-1">Partners</span>
          </motion.h1>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-8 md:mt-10 flex items-center gap-4"
        >
          <a
            href="#ecosystem"
            className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:bg-primary/90 transition-all duration-300"
          >
            Explore Ecosystem
            <RiArrowRightLine
              size={13}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </a>
          <a
            href="/about"
            className="inline-flex items-center gap-3 bg-black/45 backdrop-blur-sm border border-white/30 text-white px-7 py-3.5 text-xs uppercase tracking-[0.2em] font-medium hover:border-white/60 hover:bg-black/65 transition-all duration-300"
          >
            Our Story
          </a>
        </motion.div>
      </div>

      {/* ── Active Slide Label (bottom-left) ─────────────────────────── */}
      <div className="absolute bottom-10 left-6 md:left-14 z-20 flex items-end gap-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-1"
          >
            <span className="text-xs text-primary uppercase tracking-widest font-medium">
              {slides[activeSlide].tag}
            </span>
            <span className="font-heading text-lg text-white font-medium uppercase tracking-tight">
              {slides[activeSlide].label}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Progress Timeline (bottom-right) ─────────────────────────── */}
      <div className="absolute bottom-10 right-6 md:right-14 z-20 flex items-center gap-2.5 sm:gap-3">
        {slides.map((slide, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className="group flex flex-col items-start gap-1.5"
            aria-label={`Go to slide ${i + 1}: ${slide.label}`}
          >
            <span
              className={`text-xs uppercase tracking-widest transition-colors duration-300 ${
                i === activeSlide ? "text-white" : "text-white/40 group-hover:text-white/70"
              }`}
            >
              0{i + 1}
            </span>
            <div className="relative w-11 sm:w-14 md:w-16 lg:w-20 h-[2px] bg-white/15 overflow-hidden rounded-full">
              {i === activeSlide && isAutoPlaying && (
                <motion.div
                  key={`progress-${activeSlide}`}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: (SLIDE_DWELL_MS + SLIDE_TRANSITION_MS) / 1000,
                    ease: "linear",
                  }}
                  className="absolute inset-y-0 left-0 bg-primary rounded-full"
                />
              )}
              {i === activeSlide && !isAutoPlaying && (
                <div className="absolute inset-0 bg-primary/70 rounded-full" />
              )}
              {i < activeSlide && (
                <div className="absolute inset-0 bg-primary/50 rounded-full" />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* ── Scroll Indicator (bottom-center) ─────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-1.5 pointer-events-none"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <RiArrowDownLine size={14} className="text-white/50" />
        </motion.div>
      </motion.div>

      {/* ── Side Decorative Elements ──────────────────────────────────── */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ originY: 0 }}
        className="absolute top-0 right-[calc(50%-0.5px)] w-[1px] h-32 bg-gradient-to-b from-primary/60 to-transparent z-20 hidden md:block"
      />

      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute top-1/2 -translate-y-1/2 right-6 md:right-14 z-10 text-white/20 text-xs font-mono uppercase tracking-[0.4em] hidden lg:block"
        style={{ writingMode: "vertical-rl" }}
      >
        Est. 2010 — Dhaka
      </motion.span>
    </section>
  );
}
