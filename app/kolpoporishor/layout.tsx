import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { RiArrowRightLine } from "@remixicon/react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

const comp = siteConfig.companies.find((c) => c.name === "Kolpoporishor");

export const metadata: Metadata = {
  title: `ONP | ${comp?.name || "Kolpoporishor"}`,
  description: `${comp?.description || "Consultancy"} by ${comp?.name || "Kolpoporishor"}.`,
};

export default function KolpoporishorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        {children}

        {/* ── CTA SECTION ───────────────────────────────────────────────── */}
        <section className="py-24 md:py-32 bg-foreground text-background border-t border-border">
          <div className="container mx-auto px-6 md:px-14 flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
            <ScrollReveal className="w-auto">
              <h2 className="font-heading text-3xl md:text-5xl font-semibold tracking-tighter uppercase max-w-2xl">
                Start a project with {comp?.name || "Kolpoporishor"}
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2} className="w-auto shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 border border-background/20 text-background px-6 py-4 text-xs uppercase tracking-widest hover:bg-primary hover:border-primary transition-all duration-300 group shrink-0"
              >
                Request Consultation <RiArrowRightLine size={13} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </ScrollReveal>
          </div>
        </section>
      </main>
    </div>
  );
}
