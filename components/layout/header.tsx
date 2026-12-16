"use client";

import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { RiMenuLine, RiCloseLine, RiArrowDownSLine } from "@remixicon/react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Sheet } from "@/components/ui/sheet";

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const pathParts = pathname.split("/").filter(Boolean);
  const companySlug = pathParts[0];
  const companyName = siteConfig.companies.find(c => c.href === `/${companySlug}`)?.name;
  const isHeroRoute = ["/", "/about", "/kolpoporishor", "/kolpokowsol", "/inex"].includes(pathname);
  const isTransparentHero = isHeroRoute && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b",
        isScrolled
          ? "bg-background border-border py-4 shadow-sm"
          : "bg-transparent border-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group z-50">
          <Image
            src="/onp.svg"
            alt="ONP"
            width={32}
            height={32}
            className="w-8 h-8 object-contain shrink-0 transition-transform duration-500 group-hover:scale-95"
          />
          <span className={cn(
            "font-heading text-lg md:text-xl font-bold tracking-tighter uppercase whitespace-nowrap transition-colors duration-300",
            isTransparentHero ? "text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]" : "text-foreground"
          )}>
            Omar &amp; Partners{companyName && <span className={cn("font-normal", isTransparentHero ? "text-white/80" : "text-muted-foreground")}> | {companyName}</span>}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-7">
          <Link
            href="/"
            className={cn(
              "relative text-sm font-medium tracking-wide uppercase group px-3 py-1.5 transition-colors duration-300",
              pathname === "/"
                ? "bg-primary text-primary-foreground"
                : isTransparentHero
                ? "text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] hover:text-primary"
                : "text-foreground hover:text-primary"
            )}
          >
            <span className="relative inline-block">
              Home
              {pathname !== "/" && (
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300 ease-out" />
              )}
            </span>
          </Link>
          <Link
            href="/about"
            className={cn(
              "relative text-sm font-medium tracking-wide uppercase group px-3 py-1.5 transition-colors duration-300",
              pathname.startsWith("/about")
                ? "bg-primary text-primary-foreground"
                : isTransparentHero
                ? "text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] hover:text-primary"
                : "text-foreground hover:text-primary"
            )}
          >
            <span className="relative inline-block">
              About
              {!pathname.startsWith("/about") && (
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300 ease-out" />
              )}
            </span>
          </Link>
          
          {/* Companies Dropdown */}
          <div className="relative group">
            <Link
              href="/companies"
              className={cn(
                "relative text-sm font-medium tracking-wide uppercase transition-colors px-3 py-1.5 flex items-center gap-1",
                pathname.startsWith("/companies") || pathname.startsWith("/kolpoporishor") || pathname.startsWith("/kolpokowsol") || pathname.startsWith("/inex")
                  ? "bg-primary text-primary-foreground"
                  : isTransparentHero
                  ? "text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] group-hover:text-primary"
                  : "text-foreground group-hover:text-primary"
              )}
            >
              <span className="relative inline-block">
                Companies
                {!(pathname.startsWith("/companies") || pathname.startsWith("/kolpoporishor") || pathname.startsWith("/kolpokowsol") || pathname.startsWith("/inex")) && (
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300 ease-out" />
                )}
              </span>
              <RiArrowDownSLine size={16} className={cn(
                "transition-transform duration-300 group-hover:-rotate-180",
                pathname.startsWith("/companies") || pathname.startsWith("/kolpoporishor") || pathname.startsWith("/kolpokowsol") || pathname.startsWith("/inex")
                  ? "text-primary-foreground"
                  : isTransparentHero
                  ? "text-white group-hover:text-primary"
                  : "text-foreground group-hover:text-primary"
              )} />
            </Link>
            <div className="absolute top-[2.75rem] left-1/2 -translate-x-1/2 w-56 bg-background border border-border/50 rounded-md shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col overflow-hidden backdrop-blur-xl p-2 gap-1 z-50">
              {siteConfig.companies.slice(1).map((company) => (
                <Link key={company.href} href={company.href} className="px-4 py-3 rounded-md text-sm font-medium hover:bg-secondary hover:text-primary transition-colors flex flex-col gap-1">
                  <span className="uppercase tracking-wider">{company.name}</span>
                  <span className="text-[10px] text-muted-foreground normal-case tracking-normal">{company.description}</span>
                </Link>
              ))}
              <div className="border-t border-border/50 mt-1 pt-1">
                <Link href="/companies" className="px-4 py-3 rounded-md text-sm font-medium hover:bg-secondary hover:text-primary transition-colors flex flex-col gap-1">
                  <span className="uppercase tracking-wider">All Companies</span>
                  <span className="text-[10px] text-muted-foreground normal-case tracking-normal">Ecosystem Overview</span>
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/contact"
            className={cn(
              "relative text-sm font-medium tracking-wide uppercase group px-3 py-1.5 transition-colors duration-300",
              pathname.startsWith("/contact")
                ? "bg-primary text-primary-foreground"
                : isTransparentHero
                ? "text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] hover:text-primary"
                : "text-foreground hover:text-primary"
            )}
          >
            <span className="relative inline-block">
              Contact
              {!pathname.startsWith("/contact") && (
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300 ease-out" />
              )}
            </span>
          </Link>

          <div className={cn("ml-2 lg:ml-4 pl-4 lg:pl-6 border-l flex items-center", isTransparentHero ? "border-white/25" : "border-border")}>
            <ThemeToggle className={isTransparentHero ? "text-white hover:bg-white/10" : undefined} />
          </div>
        </nav>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-1 z-[60]">
          <ThemeToggle className={isTransparentHero ? "text-white hover:bg-white/10" : undefined} />
          <button
            className={cn("p-2 -mr-2 transition-colors", isTransparentHero ? "text-white" : "text-foreground")}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} side="left" topOffset="4rem">
          <nav className="flex flex-col gap-6 text-left">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn("text-2xl font-heading font-medium tracking-tight uppercase", pathname === "/" ? "text-primary" : "text-foreground")}
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn("text-2xl font-heading font-medium tracking-tight uppercase", pathname.startsWith("/about") ? "text-primary" : "text-foreground")}
            >
              About
            </Link>
            
            <div className="flex flex-col gap-2 pl-4 border-l border-border/50">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-mono mb-1">Ecosystem</span>
              <Link
                href="/companies"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-heading font-medium uppercase tracking-tight text-foreground hover:text-primary transition-colors"
              >
                All Companies
              </Link>
              {siteConfig.companies.slice(1).map((company) => (
                <Link
                  key={company.href}
                  href={company.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex flex-col text-foreground hover:text-primary transition-colors"
                >
                  <span className="text-lg font-heading font-medium uppercase tracking-tight">{company.name}</span>
                  <span className="text-[10px] text-muted-foreground tracking-normal">{company.description}</span>
                </Link>
              ))}
            </div>

            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn("text-2xl font-heading font-medium tracking-tight uppercase", pathname.startsWith("/contact") ? "text-primary" : "text-foreground")}
            >
              Contact
            </Link>

            <div className="pt-6 mt-2 border-t border-border/50 flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-mono">Theme</span>
              <ThemeToggle />
            </div>
          </nav>
        </Sheet>
      </div>
    </header>
  );
}
