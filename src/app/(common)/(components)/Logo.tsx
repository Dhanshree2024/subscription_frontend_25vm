"use client";

import { useTheme } from "./ThemeProvider";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl";
  className?: string;
  hidden?: boolean;
  showContainer?: boolean;
}

export function Logo({
  size = "md",
  className = "",
  hidden = false,
  showContainer = false,
}: LogoProps) {
  let isDark = false;
  let themeError = false;
try {
  const { isDark: contextIsDark } = useTheme();
  isDark = contextIsDark;
} catch (error) {
  themeError = true;

  if (typeof window !== "undefined") {
    isDark = document.documentElement.classList.contains("dark");
  } else {
    isDark = false; // default/fallback
  }
}

  const sizeClasses = {
    sm: "h-6",
    md: "h-8",
    lg: "h-10",
    xl: "h-12",
    "2xl": "h-16",
    "3xl": "h-20",
    "4xl": "h-24",
  };

  if (hidden) return null;

  const logoSrc = isDark ? "/assets/newlogo.jpg" : "/assets/newlogo.jpg";

  const logoElement = (
    <img
      src={logoSrc}
      alt="NorbiK Asset"
      className={`${
        sizeClasses[size]
      } w-auto object-contain hover:opacity-80 transition-all duration-300 ease-in-out logo-theme-transition ${
        isDark ? "logo-dark-mode" : "logo-light-mode"
      } ${className}`}
    />
  );

  if (showContainer) {
    return (
      <div className="fixed top-0 left-0 right-0 bg-background border-b border-border shadow-sm z-50 transition-colors duration-300">
        <div className="flex items-center justify-start px-4 py-3">
          {logoElement}
        </div>
      </div>
    );
  }

  return logoElement;
}
