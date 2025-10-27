"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  primaryColor: string;
  isDark: boolean;
  setTheme: (theme: Theme) => void;
  setPrimaryColor: (color: string) => void;
  applyTheme: (theme: Theme, color: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>('system');
  const [primaryColor, setPrimaryColor] = useState('#0068FF');
  const [isDark, setIsDark] = useState(false);

  const adjustColorBrightness = (hex: string, percent: number) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    
    const adjust = (color: number) => {
      if (percent > 0) {
        // Brighten
        const adjusted = Math.round(color + (255 - color) * (percent / 100));
        return Math.min(255, Math.max(0, adjusted));
      } else {
        // Darken
        const adjusted = Math.round(color * (1 + percent / 100));
        return Math.min(255, Math.max(0, adjusted));
      }
    };
    
    const r = adjust(rgb.r).toString(16).padStart(2, '0');
    const g = adjust(rgb.g).toString(16).padStart(2, '0');
    const b = adjust(rgb.b).toString(16).padStart(2, '0');
    
    return `#${r}${g}${b}`;
  };

  const adjustColorHue = (hex: string, degrees: number) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    
    // Convert RGB to HSL
    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;
    
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0;
    const s = max === min ? 0 : (max - min) / (2 - max - min);
    const l = (max + min) / 2;
    
    if (max !== min) {
      switch (max) {
        case r: h = (g - b) / (max - min) + (g < b ? 6 : 0); break;
        case g: h = (b - r) / (max - min) + 2; break;
        case b: h = (r - g) / (max - min) + 4; break;
      }
      h /= 6;
    }
    
    // Adjust hue
    h = (h + degrees / 360) % 1;
    
    // Convert HSL back to RGB
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    
    const rNew = Math.round(hue2rgb(p, q, h + 1/3) * 255);
    const gNew = Math.round(hue2rgb(p, q, h) * 255);
    const bNew = Math.round(hue2rgb(p, q, h - 1/3) * 255);
    
    const rHex = rNew.toString(16).padStart(2, '0');
    const gHex = gNew.toString(16).padStart(2, '0');
    const bHex = bNew.toString(16).padStart(2, '0');
    
    return `#${rHex}${gHex}${bHex}`;
  };

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const checkDarkMode = (currentTheme: Theme) => {
    if (currentTheme === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return currentTheme === 'dark';
  };

  const applyTheme = (themeMode: Theme, color: string) => {
    const root = document.documentElement;
    
    // Remove existing theme classes
    root.classList.remove('light', 'dark');
    
    // Determine if dark mode should be applied
    const shouldBeDark = checkDarkMode(themeMode);
    setIsDark(shouldBeDark);
    
    // Apply theme class
    root.classList.add(shouldBeDark ? 'dark' : 'light');
    
    // Apply custom primary color
    const primaryHover = adjustColorBrightness(color, shouldBeDark ? -10 : 20);
    const accentColor = adjustColorHue(color, 30);
    
    // Set CSS custom properties
    root.style.setProperty('--primary', color);
    root.style.setProperty('--primary-hover', primaryHover);
    root.style.setProperty('--accent', accentColor);
    root.style.setProperty('--chart-1', color);
    root.style.setProperty('--sidebar-primary', color);
    root.style.setProperty('--sidebar-ring', color);
    root.style.setProperty('--ring', color);
    
    // Add transition for smooth theme switching
    root.style.transition = 'color 0.3s ease, background-color 0.3s ease, border-color 0.3s ease, opacity 0.3s ease';
    
    // Save to localStorage
    localStorage.setItem('themeMode', themeMode);
    localStorage.setItem('primaryColor', color);
  };

  const handleThemeChange = (newTheme: Theme) => {
    setTheme(newTheme);
    applyTheme(newTheme, primaryColor);
  };

  const handlePrimaryColorChange = (newColor: string) => {
    setPrimaryColor(newColor);
    applyTheme(theme, newColor);
  };

  // Initialize theme on mount
  useEffect(() => {
    const savedTheme = (localStorage.getItem('themeMode') as Theme) || 'system';
    const savedColor = localStorage.getItem('primaryColor') || '#0068FF';
    
    setTheme(savedTheme);
    setPrimaryColor(savedColor);
    applyTheme(savedTheme, savedColor);
  }, []);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (theme === 'system') {
        const shouldBeDark = mediaQuery.matches;
        setIsDark(shouldBeDark);
        const root = document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(shouldBeDark ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        primaryColor,
        isDark,
        setTheme: handleThemeChange,
        setPrimaryColor: handlePrimaryColorChange,
        applyTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}