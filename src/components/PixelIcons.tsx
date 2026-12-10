import type { SVGProps } from "react";

export interface PixelIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Spawn / Compass 16x16 pixel icon
 */
export function SpawnCompassIcon({
  size = 20,
  className = "",
  ...props
}: PixelIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Outer compass rim */}
      <rect x="5" y="1" width="6" height="1" fill="currentColor" />
      <rect x="3" y="2" width="2" height="1" fill="currentColor" />
      <rect x="11" y="2" width="2" height="1" fill="currentColor" />
      <rect x="2" y="3" width="1" height="2" fill="currentColor" />
      <rect x="13" y="3" width="1" height="2" fill="currentColor" />
      <rect x="1" y="5" width="1" height="6" fill="currentColor" />
      <rect x="14" y="5" width="1" height="6" fill="currentColor" />
      <rect x="2" y="11" width="1" height="2" fill="currentColor" />
      <rect x="13" y="11" width="1" height="2" fill="currentColor" />
      <rect x="3" y="13" width="2" height="1" fill="currentColor" />
      <rect x="11" y="13" width="2" height="1" fill="currentColor" />
      <rect x="5" y="14" width="6" height="1" fill="currentColor" />
      {/* Inner dial */}
      <rect x="5" y="2" width="6" height="12" fill="currentColor" opacity="0.18" />
      <rect x="2" y="5" width="12" height="6" fill="currentColor" opacity="0.18" />
      {/* Needle North (accent) */}
      <rect x="8" y="4" width="2" height="2" fill="var(--accent-primary, #C23E73)" />
      <rect x="9" y="3" width="2" height="2" fill="var(--accent-primary, #C23E73)" />
      {/* Center pivot */}
      <rect x="7" y="7" width="2" height="2" fill="currentColor" />
      {/* Needle South */}
      <rect x="6" y="9" width="2" height="2" fill="currentColor" opacity="0.65" />
      <rect x="5" y="10" width="2" height="2" fill="currentColor" opacity="0.65" />
    </svg>
  );
}

/**
 * Book / About 16x16 pixel icon
 */
export function BookAboutIcon({
  size = 20,
  className = "",
  ...props
}: PixelIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Book cover */}
      <rect x="3" y="2" width="10" height="12" fill="currentColor" />
      {/* Spine */}
      <rect x="2" y="3" width="1" height="10" fill="currentColor" />
      <rect x="3" y="3" width="1" height="10" fill="var(--accent-secondary, #86396E)" />
      {/* Pages */}
      <rect x="4" y="3" width="8" height="10" fill="var(--bg-base, #1D356D)" opacity="0.25" />
      <rect x="5" y="4" width="6" height="8" fill="var(--text-primary, #F8F9FA)" opacity="0.9" />
      {/* Enchanted text lines */}
      <rect x="6" y="5" width="4" height="1" fill="var(--accent-primary, #C23E73)" />
      <rect x="6" y="7" width="4" height="1" fill="currentColor" />
      <rect x="6" y="9" width="3" height="1" fill="currentColor" />
      {/* Bookmark ribbon */}
      <rect x="10" y="12" width="2" height="3" fill="var(--accent-primary, #C23E73)" />
    </svg>
  );
}

/**
 * Crafting Table / Quests 16x16 pixel icon
 */
export function CraftingTableIcon({
  size = 20,
  className = "",
  ...props
}: PixelIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Outer frame */}
      <rect x="1" y="1" width="14" height="14" fill="currentColor" />
      {/* Top crafting grid surface */}
      <rect x="2" y="2" width="12" height="5" fill="var(--bg-surface, #52366F)" />
      {/* 3x3 grid slots on top */}
      <rect x="3" y="3" width="2" height="1" fill="var(--accent-primary, #C23E73)" />
      <rect x="7" y="3" width="2" height="1" fill="var(--text-primary, #F8F9FA)" />
      <rect x="11" y="3" width="2" height="1" fill="var(--accent-primary, #C23E73)" />
      <rect x="3" y="5" width="2" height="1" fill="var(--text-primary, #F8F9FA)" />
      <rect x="7" y="5" width="2" height="1" fill="var(--accent-primary, #C23E73)" />
      <rect x="11" y="5" width="2" height="1" fill="var(--text-primary, #F8F9FA)" />
      {/* Divider plank */}
      <rect x="2" y="7" width="12" height="1" fill="currentColor" />
      {/* Front plank & tool detail */}
      <rect x="2" y="8" width="12" height="6" fill="var(--accent-secondary, #86396E)" />
      <rect x="4" y="9" width="2" height="4" fill="var(--text-primary, #F8F9FA)" opacity="0.85" />
      <rect x="10" y="9" width="2" height="3" fill="var(--text-primary, #F8F9FA)" opacity="0.85" />
      <rect x="7" y="10" width="2" height="4" fill="currentColor" opacity="0.35" />
    </svg>
  );
}

/**
 * Command Block / Craft 16x16 pixel icon
 */
export function CommandBlockIcon({
  size = 20,
  className = "",
  ...props
}: PixelIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Block border */}
      <rect x="1" y="1" width="14" height="14" fill="currentColor" />
      {/* Inner block body */}
      <rect x="2" y="2" width="12" height="12" fill="var(--bg-surface, #52366F)" />
      {/* Corner rivets */}
      <rect x="2" y="2" width="2" height="2" fill="var(--accent-secondary, #86396E)" />
      <rect x="12" y="2" width="2" height="2" fill="var(--accent-secondary, #86396E)" />
      <rect x="2" y="12" width="2" height="2" fill="var(--accent-secondary, #86396E)" />
      <rect x="12" y="12" width="2" height="2" fill="var(--accent-secondary, #86396E)" />
      {/* Center command diamond/circuit */}
      <rect x="5" y="5" width="6" height="6" fill="currentColor" />
      <rect x="6" y="6" width="4" height="4" fill="var(--accent-primary, #C23E73)" />
      <rect x="7" y="7" width="2" height="2" fill="var(--text-primary, #F8F9FA)" />
      {/* Circuit traces */}
      <rect x="7" y="3" width="2" height="2" fill="var(--accent-primary, #C23E73)" />
      <rect x="7" y="11" width="2" height="2" fill="var(--accent-primary, #C23E73)" />
      <rect x="3" y="7" width="2" height="2" fill="var(--accent-primary, #C23E73)" />
      <rect x="11" y="7" width="2" height="2" fill="var(--accent-primary, #C23E73)" />
    </svg>
  );
}

/**
 * Portal / Contact 16x16 pixel icon
 */
export function PortalIcon({
  size = 20,
  className = "",
  ...props
}: PixelIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Obsidian portal frame */}
      <rect x="2" y="1" width="12" height="2" fill="currentColor" />
      <rect x="2" y="13" width="12" height="2" fill="currentColor" />
      <rect x="2" y="3" width="2" height="10" fill="currentColor" />
      <rect x="12" y="3" width="2" height="10" fill="currentColor" />
      {/* Portal swirl core */}
      <rect x="4" y="3" width="8" height="10" fill="var(--accent-secondary, #86396E)" />
      <rect x="5" y="4" width="6" height="8" fill="var(--accent-primary, #C23E73)" />
      {/* Swirl pixels */}
      <rect x="6" y="5" width="2" height="2" fill="var(--text-primary, #F8F9FA)" opacity="0.85" />
      <rect x="8" y="7" width="2" height="2" fill="var(--text-primary, #F8F9FA)" opacity="0.7" />
      <rect x="6" y="9" width="2" height="2" fill="var(--text-primary, #F8F9FA)" opacity="0.85" />
    </svg>
  );
}

/**
 * Day / Night Minecraft Clock 16x16 pixel icon
 */
export function ClockDayNightIcon({
  mode = "dark",
  size = 20,
  className = "",
  ...props
}: PixelIconProps & { mode?: "dark" | "light" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Gold/pixel clock bezel */}
      <rect x="5" y="1" width="6" height="1" fill="currentColor" />
      <rect x="3" y="2" width="2" height="1" fill="currentColor" />
      <rect x="11" y="2" width="2" height="1" fill="currentColor" />
      <rect x="2" y="3" width="1" height="2" fill="currentColor" />
      <rect x="13" y="3" width="1" height="2" fill="currentColor" />
      <rect x="1" y="5" width="1" height="6" fill="currentColor" />
      <rect x="14" y="5" width="1" height="6" fill="currentColor" />
      <rect x="2" y="11" width="1" height="2" fill="currentColor" />
      <rect x="13" y="11" width="1" height="2" fill="currentColor" />
      <rect x="3" y="13" width="2" height="1" fill="currentColor" />
      <rect x="11" y="13" width="2" height="1" fill="currentColor" />
      <rect x="5" y="14" width="6" height="1" fill="currentColor" />

      {/* Sky dial */}
      <rect
        x="4"
        y="3"
        width="8"
        height="10"
        fill={mode === "dark" ? "#1D356D" : "#3F72AF"}
      />
      <rect
        x="3"
        y="5"
        width="10"
        height="6"
        fill={mode === "dark" ? "#1D356D" : "#3F72AF"}
      />

      {mode === "dark" ? (
        <>
          {/* Crescent Moon + Stars */}
          <rect x="6" y="5" width="4" height="1" fill="#F8F9FA" />
          <rect x="5" y="6" width="2" height="4" fill="#F8F9FA" />
          <rect x="6" y="10" width="4" height="1" fill="#F8F9FA" />
          <rect x="10" y="5" width="1" height="1" fill="#C23E73" />
          <rect x="10" y="9" width="1" height="1" fill="#C5CAE9" />
        </>
      ) : (
        <>
          {/* Sun */}
          <rect x="6" y="5" width="4" height="6" fill="#FBBF24" />
          <rect x="5" y="6" width="6" height="4" fill="#FBBF24" />
          <rect x="7" y="7" width="2" height="2" fill="#FEF3C7" />
        </>
      )}

      {/* Horizon bar */}
      <rect x="3" y="11" width="10" height="1" fill="currentColor" opacity="0.5" />
    </svg>
  );
}
