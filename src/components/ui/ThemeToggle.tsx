"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  return (
    <button
      onClick={toggle}
      aria-label={mounted ? `Switch to ${theme === "dark" ? "light" : "dark"} mode` : "Toggle theme"}
      className="relative inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors"
      style={{ background: "var(--toggle-bg)" }}
    >
      <span className="relative block w-5 h-5">
        <Sun
          size={18}
          className="absolute inset-0 transition-all duration-300 dark:opacity-0 dark:rotate-90 dark:scale-0"
          style={{ color: "var(--toggle-color)" }}
        />
        <Moon
          size={18}
          className="absolute inset-0 transition-all duration-300 opacity-0 rotate-90 scale-0 dark:opacity-100 dark:rotate-0 dark:scale-100"
          style={{ color: "var(--toggle-color)" }}
        />
      </span>
    </button>
  );
}
