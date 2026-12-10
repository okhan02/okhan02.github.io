import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Hammer } from "lucide-react";
import { ACTIVE_PROJECTS, type ProjectItem } from "../data/portfolio";
import { CraftingTableIcon } from "./PixelIcons";

function ProjectQuestCard({
  project,
  index,
  shouldReduceMotion,
}: {
  project: ProjectItem;
  index: number;
  shouldReduceMotion: boolean;
}) {
  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.24, delay: index * 0.08, ease: "easeOut" }
      }
      className="pixel-panel enchant-shimmer flex h-full flex-col justify-between p-6 md:p-7"
    >
      <div>
        {/* Card Header: Slot number + IN PROGRESS pixel badge */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <span
            className="font-mono text-xs tracking-wider uppercase"
            style={{ color: "var(--text-muted)" }}
          >
            SLOT_{project.slotNumber} // QUEST_ITEM
          </span>

          <span
            className="font-display inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase"
            style={{
              backgroundColor: "var(--bg-elevated)",
              color: "var(--accent-primary)",
              border: "2px solid var(--border-pixel)",
              boxShadow: "2px 2px 0px var(--shadow-pixel)",
            }}
          >
            <Hammer size={12} aria-hidden="true" />
            {project.status}
          </span>
        </div>

        {/* Project Title & Tagline */}
        <h3
          className="font-display text-xl leading-snug tracking-tight md:text-2xl"
          style={{ color: "var(--text-primary)" }}
        >
          {project.name}
        </h3>

        <p
          className="mt-2 text-sm font-medium leading-relaxed md:text-base"
          style={{ color: "var(--accent-primary)" }}
        >
          {project.tagline}
        </p>

        {/* Project Tags */}
        <ul
          aria-label={`${project.name} categories`}
          className="mt-4 flex flex-wrap gap-2"
        >
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="font-mono px-2.5 py-1 text-xs"
              style={{
                backgroundColor: "var(--bg-terminal)",
                color: "var(--text-primary)",
                border: "1px solid var(--border-pixel)",
              }}
            >
              {tag}
            </li>
          ))}
        </ul>

        {/* Description */}
        <p
          className="mt-4 text-sm leading-relaxed md:text-base"
          style={{ color: "var(--text-muted)" }}
        >
          {project.description}
        </p>

        {/* Stack */}
        <ul
          aria-label={`${project.name} stack`}
          className="mt-5 flex flex-wrap gap-1.5"
        >
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="font-mono px-2 py-0.5 text-[11px]"
              style={{
                backgroundColor: "var(--bg-base)",
                color: "var(--text-muted)",
                border: "1px solid var(--border-pixel)",
              }}
            >
              #{tech}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer CTA */}
      <div
        className="mt-6 flex items-center justify-between gap-4 pt-5"
        style={{ borderTop: "2px dashed var(--border-pixel)" }}
      >
        <span
          className="font-mono text-xs"
          style={{ color: "var(--text-muted)" }}
        >
          github.com/okhan02
        </span>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="pixel-btn font-display px-4 py-2 text-xs font-bold tracking-wide uppercase"
          style={{
            backgroundColor: "var(--accent-primary)",
            color: "#F8F9FA",
          }}
        >
          <span>View Source</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="quests"
      aria-labelledby="quests-heading"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-col gap-3 md:mb-12">
        <div className="flex items-center gap-3">
          <span
            className="inline-flex h-9 w-9 items-center justify-center"
            style={{
              backgroundColor: "var(--bg-surface)",
              color: "var(--text-primary)",
              border: "2px solid var(--border-pixel)",
              boxShadow: "3px 3px 0px var(--shadow-pixel)",
            }}
          >
            <CraftingTableIcon size={20} />
          </span>
          <span
            className="font-mono text-xs tracking-widest uppercase"
            style={{ color: "var(--accent-primary)" }}
          >
            [03 // ACTIVE_QUESTS]
          </span>
        </div>

        <h2
          id="quests-heading"
          className="font-display text-2xl tracking-tight sm:text-3xl md:text-4xl"
          style={{ color: "var(--text-primary)" }}
        >
          Active Quests / Crafting Table
        </h2>

        <p
          className="max-w-2xl text-sm leading-relaxed sm:text-base"
          style={{ color: "var(--text-muted)" }}
        >
          Enchanted builds currently in progress—combining agentic orchestration
          with deliberate product craft from zero to production.
        </p>
      </div>

      {/* Enchanted Item Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {ACTIVE_PROJECTS.map((project, index) => (
          <ProjectQuestCard
            key={project.id}
            project={project}
            index={index}
            shouldReduceMotion={shouldReduceMotion}
          />
        ))}
      </div>
    </section>
  );
}
