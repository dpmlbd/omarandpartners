"use client";

import { useTheme } from "next-themes";
import { RiMoonLine, RiSunLine } from "@remixicon/react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-9 h-9" />;

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className={cn(
        "p-2 rounded-full hover:bg-secondary/30 transition-colors text-foreground border border-transparent hover:border-border",
        className
      )}
      aria-label="Toggle Theme"
    >
      {theme === "dark" ? <RiSunLine size={18} /> : <RiMoonLine size={18} />}
    </button>
  );
}
