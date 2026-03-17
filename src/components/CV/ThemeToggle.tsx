"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Prevent hydration mismatch by indicating component has mounted
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className="p-2 text-brand-muted hover:text-brand transition-colors" type="button" aria-label="Toggle Theme">
        <Sun className="w-5 h-5 hidden" />
        <Moon className="w-5 h-5 hidden" />
      </button>
    );
  }

  return (
    <button
      className="p-2 text-brand-muted hover:text-brand transition-colors"
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle Theme"
    >
      {resolvedTheme === "dark" ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  );
}
