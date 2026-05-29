"use client";

import { Button } from "@/shared/components/button";
import { MoonIcon, SunIcon } from "@/shared/components/icons";
import { useTheme } from "next-themes";

export const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="h-10 rounded-full px-2"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Light theme" : "Dark theme"}
    >
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:cursor-pointer ${!isDark ? "bg-muted text-foreground" : "text-muted-foreground"}`}
      >
        <SunIcon />
      </span>
      <span
        className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors hover:cursor-pointer ${isDark ? "bg-muted text-foreground" : "text-muted-foreground"}`}
      >
        <MoonIcon />
      </span>
    </Button>
  );
};
