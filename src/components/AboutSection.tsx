import { motion, useReducedMotion } from "framer-motion";
import { Shield, Sparkles, Terminal } from "lucide-react";
import { PLAYER_PROFILE, SKILL_BARS } from "../data/portfolio";
import { BookAboutIcon } from "./PixelIcons";

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  const pillars = [
    {
      icon: Shield,
      title: "Security-First",
      desc: "MS in Cyber Security rigor baked into every boundary.",
    },
    {
      icon: Terminal,
      title: "Agentic Velocity",
      desc: "Multi-agent orchestration to scaffold, test, and ship fast.",
    },
    {
      icon: Sparkles,
      title: "Human Taste",
      desc: "Deliberate craft and tactile UX that feels alive.",
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Section Header */}
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[var(--text-muted)]">
            <BookAboutIcon size={18} className="text-[var(--accent-primary)]" />
            <span className="font-display text-xs uppercase tracking-widest">
              About &amp; Stats
            </span>
          </div>
          <h2
            id="about-heading"
            className="font-display text-2xl tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            Character Sheet
          </h2>
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          GUILD: {PLAYER_PROFILE.education}
        </span>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Character Narrative */}
        <motion.div
          className="pixel-panel flex flex-col justify-between p-5 sm:p-6 lg:col-span-5"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35 }}
        >
          <div>
            <div className="mb-4 flex items-center justify-between border-b-2 border-[var(--border-pixel)] pb-2.5">
              <span className="font-display text-xs uppercase tracking-wider text-[var(--text-primary)]">
                Lore &amp; Discipline
              </span>
              <span className="font-mono text-[11px] text-[var(--accent-primary)] font-semibold">
                LVL_MAX
              </span>
            </div>

            <div className="space-y-4 font-sans text-sm leading-relaxed text-[var(--text-primary)] sm:text-base">
              {PLAYER_PROFILE.bio.map((paragraph, index) => (
                <p key={index} className={index === 1 ? "text-[var(--text-muted)]" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Core Attribute Pillars */}
          <div className="mt-6 grid grid-cols-1 gap-2.5 border-t-2 border-[var(--border-pixel)] pt-4 sm:grid-cols-3 lg:grid-cols-1">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-2.5 border border-[var(--border-pixel)] bg-[var(--bg-elevated)] p-2.5"
              >
                <Icon
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <div>
                  <div className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                    {title}
                  </div>
                  <div className="font-sans text-xs text-[var(--text-muted)]">
                    {desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: 4 Minecraft Experience-Bar Style Skill Meters */}
        <div className="pixel-panel p-5 sm:p-6 lg:col-span-7">
          <div className="mb-5 flex items-center justify-between border-b-2 border-[var(--border-pixel)] pb-2.5">
            <span className="font-display text-xs uppercase tracking-wider text-[var(--text-primary)]">
              Experience &amp; Skill Bars
            </span>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              XP_ALLOCATION
            </span>
          </div>

          <div className="space-y-5">
            {SKILL_BARS.map((skill, idx) => (
              <div key={skill.id} className="space-y-1.5">
                {/* Skill Header + Level Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] uppercase text-[var(--accent-primary)] font-semibold">
                      [{skill.category}]
                    </span>
                    <h3 className="font-sans text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                      {skill.name}
                    </h3>
                  </div>

                  <span className="inline-flex items-center border-2 border-[var(--border-pixel)] bg-[var(--bg-terminal)] px-2 py-0.5 font-display text-[11px] text-[var(--text-primary)]">
                    LVL {skill.level}
                  </span>
                </div>

                {/* Minecraft XP Bar Track */}
                <div
                  className="relative h-5 w-full overflow-hidden border-2 border-[var(--border-pixel)] bg-[var(--bg-terminal)]"
                  role="progressbar"
                  aria-label={skill.name}
                  aria-valuenow={skill.xpPercent}
                  aria-valuemin={0}
                  aria-valuemax={skill.maxLevel}
                >
                  {/* Animated Stepped Fill */}
                  <motion.div
                    className="h-full bg-[var(--accent-primary)]"
                    initial={
                      shouldReduceMotion
                        ? { width: `${skill.xpPercent}%` }
                        : { width: "0%" }
                    }
                    whileInView={{ width: `${skill.xpPercent}%` }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.65,
                            delay: idx * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                  />

                  {/* Segmented Minecraft XP Bar Notches Overlay */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 grid grid-cols-10"
                  >
                    {Array.from({ length: 10 }).map((_, segmentIdx) => (
                      <div
                        key={segmentIdx}
                        className="border-r border-[var(--bg-base)]/45 last:border-r-0"
                      />
                    ))}
                  </div>
                </div>

                {/* Skill Detail */}
                <p className="font-sans text-xs text-[var(--text-muted)]">
                  {skill.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
