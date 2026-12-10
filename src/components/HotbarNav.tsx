import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import {
  BookAboutIcon,
  ClockDayNightIcon,
  CommandBlockIcon,
  CraftingTableIcon,
  PortalIcon,
  SpawnCompassIcon,
  type PixelIconProps,
} from "./PixelIcons";

interface NavSlot {
  id: string;
  href: string;
  label: string;
  slot: string;
  Icon: (props: PixelIconProps) => React.JSX.Element;
}

const NAV_SLOTS: NavSlot[] = [
  {
    id: "spawn",
    href: "#spawn",
    label: "Spawn",
    slot: "1",
    Icon: SpawnCompassIcon,
  },
  {
    id: "about",
    href: "#about",
    label: "About",
    slot: "2",
    Icon: BookAboutIcon,
  },
  {
    id: "quests",
    href: "#quests",
    label: "Quests",
    slot: "3",
    Icon: CraftingTableIcon,
  },
  {
    id: "craft",
    href: "#craft",
    label: "Craft",
    slot: "4",
    Icon: CommandBlockIcon,
  },
  {
    id: "portal",
    href: "#portal",
    label: "Portal",
    slot: "5",
    Icon: PortalIcon,
  },
];

export function HotbarNav() {
  const { theme, isDark, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>("spawn");

  useEffect(() => {
    const sectionIds = NAV_SLOTS.map((item) => item.id);
    const ratios = new Map<string, number>();

    const pickActiveSection = () => {
      let bestId = "";
      let bestRatio = 0;

      for (const id of sectionIds) {
        const ratio = ratios.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveSection(bestId);
        return;
      }

      // Fallback when scrolling near top or bottom edges
      const viewportCenter = window.innerHeight * 0.45;
      let closestId = sectionIds[0];
      let closestDist = Number.POSITIVE_INFINITY;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestId = id;
        }
      }

      setActiveSection(closestId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }
        pickActiveSection();
      },
      {
        rootMargin: "-15% 0px -30% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    const observeTargets = () => {
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    };

    observeTargets();

    return () => {
      observer.disconnect();
    };
  }, []);

  const clockAriaLabel = isDark
    ? "Switch to Day Mode"
    : "Switch to Night Mode";

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1rem)] max-w-xl pointer-events-none">
      <nav
        aria-label="Hotbar section navigation"
        className="pointer-events-auto mx-auto w-fit max-w-full bg-[var(--bg-elevated)]/95 backdrop-blur-sm border-[3px] border-[var(--border-pixel)] shadow-[4px_4px_0px_var(--shadow-pixel)] p-1.5 sm:p-2"
      >
        <ul className="grid grid-cols-6 gap-1 sm:gap-1.5 list-none m-0 p-0">
          {NAV_SLOTS.map(({ id, href, label, slot, Icon }) => {
            const isActive = activeSection === id;
            return (
              <li key={id} className="m-0 p-0">
                <a
                  href={href}
                  onClick={() => setActiveSection(id)}
                  aria-current={isActive ? "location" : undefined}
                  className={[
                    "relative flex flex-col items-center justify-center min-w-[48px] sm:min-w-[68px] px-1.5 py-1.5 sm:px-2.5 sm:py-2 border-2 transition-transform duration-75 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]",
                    isActive
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/20 text-[var(--text-primary)] shadow-[2px_2px_0px_var(--shadow-pixel)] -translate-y-0.5"
                      : "border-[var(--border-pixel)]/70 bg-[var(--bg-surface)]/80 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface)] active:translate-y-0.5",
                  ].join(" ")}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-1 right-1 h-[3px] bg-[var(--accent-primary)]"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="self-start font-mono text-[8px] sm:text-[9px] leading-none opacity-75 mb-0.5"
                  >
                    {slot}
                  </span>
                  <Icon size={20} className="shrink-0" />
                  <span className="mt-1 font-display text-[8px] sm:text-[10px] leading-none tracking-tight truncate max-w-full">
                    {label}
                  </span>
                </a>
              </li>
            );
          })}

          {/* Slot 6: Day / Night Clock Toggle */}
          <li className="m-0 p-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={clockAriaLabel}
              title={clockAriaLabel}
              className="relative w-full h-full flex flex-col items-center justify-center min-w-[48px] sm:min-w-[68px] px-1.5 py-1.5 sm:px-2.5 sm:py-2 border-2 border-[var(--border-pixel)]/70 bg-[var(--bg-surface)]/80 text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface)] active:translate-y-0.5 transition-transform duration-75 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <span
                aria-hidden="true"
                className="self-start font-mono text-[8px] sm:text-[9px] leading-none opacity-75 mb-0.5"
              >
                6
              </span>
              <ClockDayNightIcon mode={theme} size={20} className="shrink-0" />
              <span className="mt-1 font-display text-[8px] sm:text-[10px] leading-none tracking-tight truncate max-w-full">
                {isDark ? "Night" : "Day"}
              </span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}
