import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Cpu } from "lucide-react";
import { PLAYER_PROFILE } from "../data/portfolio";

export interface PlayerCardProps {
  className?: string;
}

function AvatarFallback() {
  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center"
      style={{
        background:
          "linear-gradient(160deg, var(--bg-terminal) 0%, var(--bg-surface) 60%, var(--accent-secondary) 100%)",
      }}
      role="img"
      aria-label={`${PLAYER_PROFILE.name} pixel avatar monogram`}
    >
      <svg
        width="64"
        height="64"
        viewBox="0 0 16 16"
        fill="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="4" y="2" width="8" height="8" fill="var(--text-primary)" opacity="0.9" />
        <rect x="5" y="4" width="2" height="2" fill="var(--bg-base)" />
        <rect x="9" y="4" width="2" height="2" fill="var(--bg-base)" />
        <rect x="6" y="7" width="4" height="1" fill="var(--accent-primary)" />
        <rect x="3" y="10" width="10" height="5" fill="var(--accent-primary)" />
        <rect x="5" y="11" width="6" height="4" fill="var(--bg-elevated)" opacity="0.35" />
      </svg>
      <span className="font-display text-lg tracking-wider text-[var(--text-primary)]">
        OK
      </span>
    </div>
  );
}

export function PlayerCard({ className = "" }: PlayerCardProps) {
  const [imgError, setImgError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const metadataRows = [
    { label: "Player", value: PLAYER_PROFILE.name },
    { label: "Class", value: PLAYER_PROFILE.classTitle },
    { label: "Guild / Edu", value: PLAYER_PROFILE.education },
  ];

  return (
    <div className={`relative mx-auto w-full max-w-md ${className}`}>
      {/* Floating Voxel / Agent Node — Top Left */}
      <motion.div
        aria-hidden="true"
        className="pixel-panel pointer-events-none absolute -top-4 -left-3 z-20 hidden items-center gap-1.5 px-2.5 py-1.5 sm:flex"
        style={{ backgroundColor: "var(--bg-elevated)" }}
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -6, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <Cpu className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
        <span className="font-mono text-[11px] font-semibold tracking-tight text-[var(--text-primary)]">
          AGENT_NODE
        </span>
      </motion.div>

      {/* Floating Voxel / Security Node — Bottom Right */}
      <motion.div
        aria-hidden="true"
        className="pixel-panel pointer-events-none absolute -right-3 -bottom-4 z-20 hidden items-center gap-1.5 px-2.5 py-1.5 sm:flex"
        style={{ backgroundColor: "var(--bg-elevated)" }}
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, 6, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 4.1, repeat: Infinity, ease: "easeInOut", delay: 0.4 }
        }
      >
        <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
        <span className="font-mono text-[11px] font-semibold tracking-tight text-[var(--text-primary)]">
          SEC_READY
        </span>
      </motion.div>

      {/* Decorative Floating Voxel Cube — Top Right */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 -right-5 z-10 hidden h-5 w-5 border-2 border-[var(--border-pixel)] bg-[var(--accent-primary)] shadow-[2px_2px_0px_var(--shadow-pixel)] md:block"
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -8, 0], rotate: [0, 6, 0] }
        }
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }
        }
      />

      {/* Main Minecraft Inventory Player Card */}
      <motion.aside
        aria-label="Player Inventory Card"
        className="pixel-panel relative z-10 overflow-hidden p-4 sm:p-5"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        {/* Inventory Header Bar */}
        <div className="mb-4 flex items-center justify-between border-b-2 border-[var(--border-pixel)] pb-2.5">
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-2.5 w-2.5 bg-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span className="font-display text-xs uppercase tracking-wider text-[var(--text-primary)]">
              Player_Inventory
            </span>
          </div>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            SLOT [00]
          </span>
        </div>

        {/* Portrait + RPG Metadata Layout */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch">
          {/* Portrait Frame with Theme-Aware Backdrop & Vignette */}
          <div
            className="relative mx-auto aspect-[4/5] w-44 shrink-0 overflow-hidden border-2 border-[var(--border-pixel)] shadow-[3px_3px_0px_var(--shadow-pixel)] sm:mx-0 sm:w-40"
            style={{
              background:
                "radial-gradient(circle at 50% 30%, var(--accent-secondary) 0%, var(--bg-surface) 55%, var(--bg-base) 100%)",
            }}
          >
            {imgError ? (
              <AvatarFallback />
            ) : (
              <>
                <img
                  src={PLAYER_PROFILE.avatarSrc}
                  alt={`${PLAYER_PROFILE.name} — ${PLAYER_PROFILE.classTitle}`}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                  style={{
                    filter: "contrast(1.04) saturate(0.9)",
                  }}
                />
                {/* Theme-integrated vignette & edge blend to mask bright blue backdrop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 38%, transparent 42%, color-mix(in srgb, var(--bg-base) 72%, transparent) 88%, var(--bg-base) 100%)",
                  }}
                />
                {/* Subtle bottom gradient for crisp pixel framing */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4"
                  style={{
                    background:
                      "linear-gradient(to top, color-mix(in srgb, var(--bg-surface) 88%, transparent), transparent)",
                  }}
                />
                {/* Corner pixel brackets */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 left-1.5 h-2 w-2 border-t-2 border-l-2 border-[var(--accent-primary)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 right-1.5 h-2 w-2 border-t-2 border-r-2 border-[var(--accent-primary)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 left-1.5 h-2 w-2 border-b-2 border-l-2 border-[var(--accent-primary)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1.5 bottom-1.5 h-2 w-2 border-r-2 border-b-2 border-[var(--accent-primary)]"
                />
              </>
            )}
          </div>

          {/* RPG-Style Metadata Table */}
          <div className="flex flex-1 flex-col justify-between gap-2.5">
            <dl className="space-y-2">
              {metadataRows.map((row) => (
                <div
                  key={row.label}
                  className="border border-[var(--border-pixel)] bg-[var(--bg-elevated)] px-3 py-2"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                    {row.label}
                  </dt>
                  <dd className="mt-0.5 font-sans text-sm font-semibold text-[var(--text-primary)]">
                    {row.value}
                  </dd>
                </div>
              ))}

              {/* Status Row with Pulsing Dot */}
              <div className="border border-[var(--border-pixel)] bg-[var(--bg-terminal)] px-3 py-2">
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  Status
                </dt>
                <dd className="mt-1 flex items-center gap-2 font-mono text-xs font-medium text-[var(--text-primary)]">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    {!shouldReduceMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    )}
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <span>{PLAYER_PROFILE.status}</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Inventory Telemetry Footer */}
        <div className="mt-4 flex items-center justify-between border-t-2 border-[var(--border-pixel)] pt-2.5 font-mono text-[11px] text-[var(--text-muted)]">
          <span>MODE: OVERWORLD_BUILD</span>
          <span className="text-[var(--accent-primary)] font-semibold">
            [AGENT_ONLINE]
          </span>
        </div>
      </motion.aside>
    </div>
  );
}
