import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type ColorScheme = "dark" | "light";

export interface ThemeContextValue {
  theme: ColorScheme;
  isDark: boolean;
  setTheme: (scheme: ColorScheme) => void;
  toggleTheme: () => void;
}

const STORAGE_KEY = "color-scheme";

function readInitialTheme(): ColorScheme {
  if (typeof document !== "undefined") {
    const metaContent = document
      .querySelector('meta[name="color-scheme"]')
      ?.getAttribute("content");
    if (metaContent === "light" || metaContent === "dark") {
      return metaContent;
    }
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted contexts
  }

  return "dark";
}

function applyMetaColorScheme(scheme: ColorScheme): void {
  if (typeof document === "undefined") return;
  let meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "color-scheme";
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", scheme);
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ColorScheme>(readInitialTheme);

  const setTheme = useCallback((scheme: ColorScheme) => {
    setThemeState(scheme);
    applyMetaColorScheme(scheme);
    try {
      window.localStorage.setItem(STORAGE_KEY, scheme);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ColorScheme = prev === "dark" ? "light" : "dark";
      applyMetaColorScheme(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    applyMetaColorScheme(theme);
  }, [theme]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      if (event.newValue === "light" || event.newValue === "dark") {
        setThemeState(event.newValue);
        applyMetaColorScheme(event.newValue);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === "dark",
        setTheme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
