import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronRight, Terminal } from "lucide-react";
import {
  WORKFLOW_PHASES,
  WORKFLOW_STACK_TAGS,
  type WorkflowPhase,
} from "../data/portfolio";
import { CommandBlockIcon } from "./PixelIcons";

export function WorkflowSection() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [activePhaseId, setActivePhaseId] = useState<string>(
    WORKFLOW_PHASES[0]?.id ?? "concept-soul"
  );

  const activePhase: WorkflowPhase =
    WORKFLOW_PHASES.find((phase) => phase.id === activePhaseId) ??
    WORKFLOW_PHASES[0];

  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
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
            <CommandBlockIcon size={20} />
          </span>
          <span
            className="font-mono text-xs tracking-widest uppercase"
            style={{ color: "var(--accent-primary)" }}
          >
            [04 // COMMAND_BLOCK]
          </span>
        </div>

        <h2
          id="craft-heading"
          className="font-display text-2xl tracking-tight sm:text-3xl md:text-4xl"
          style={{ color: "var(--text-primary)" }}
        >
          The Agentic Workflow
        </h2>

        <p
          className="max-w-2xl text-sm leading-relaxed sm:text-base"
          style={{ color: "var(--text-muted)" }}
        >
          Select a command block phase to inspect how ideas move from human
          taste and problem framing to hardened production software.
        </p>
      </div>

      {/* Interactive Command Block Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Phase Selector */}
        <div
          role="group"
          aria-label="Workflow phases"
          className="flex flex-col gap-3 lg:col-span-5"
        >
          {WORKFLOW_PHASES.map((phase) => {
            const isActive = phase.id === activePhase.id;
            return (
              <button
                key={phase.id}
                type="button"
                aria-pressed={isActive}
                aria-controls="command-block-terminal"
                onClick={() => setActivePhaseId(phase.id)}
                className="pixel-btn w-full justify-between px-4 py-3.5 text-left"
                style={{
                  backgroundColor: isActive
                    ? "var(--accent-primary)"
                    : "var(--bg-surface)",
                  color: isActive ? "#F8F9FA" : "var(--text-primary)",
                }}
              >
                <div className="flex min-w-0 flex-col gap-1">
                  <span className="font-display truncate text-sm tracking-wide">
                    {phase.title}
                  </span>
                  <span
                    className="font-mono truncate text-xs"
                    style={{
                      color: isActive
                        ? "rgba(248, 249, 250, 0.85)"
                        : "var(--text-muted)",
                    }}
                  >
                    {phase.command}
                  </span>
                </div>

                <ChevronRight
                  size={18}
                  aria-hidden="true"
                  className="shrink-0"
                  style={{
                    transform: isActive ? "translateX(2px)" : "none",
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Command Block Terminal Output */}
        <div className="lg:col-span-7">
          <div
            id="command-block-terminal"
            aria-live="polite"
            className="pixel-panel flex h-full flex-col overflow-hidden"
            style={{ backgroundColor: "var(--bg-terminal)" }}
          >
            {/* Terminal Title Bar */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderBottom: "2px solid var(--border-pixel)",
              }}
            >
              <div className="flex items-center gap-2">
                <Terminal
                  size={15}
                  aria-hidden="true"
                  style={{ color: "var(--accent-primary)" }}
                />
                <span
                  className="font-mono text-xs font-semibold tracking-wider uppercase"
                  style={{ color: "var(--text-primary)" }}
                >
                  command_block.sh — PHASE_{activePhase.step}
                </span>
              </div>

              <span
                className="font-mono inline-flex items-center gap-1.5 text-[11px]"
                style={{ color: "var(--text-muted)" }}
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2"
                  style={{ backgroundColor: "var(--accent-primary)" }}
                />
                ONLINE
              </span>
            </div>

            {/* Stepped Terminal Body */}
            <div className="flex-1 p-5 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhase.id}
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.16, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="flex flex-col gap-4"
                >
                  {/* Command Prompt Line */}
                  <div
                    className="font-mono text-xs sm:text-sm"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    <span className="select-none">$ </span>
                    {activePhase.command}
                  </div>

                  {/* Phase Summary */}
                  <p
                    className="text-sm leading-relaxed sm:text-base"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {activePhase.summary}
                  </p>

                  {/* Execution Logs */}
                  <ul
                    aria-label={`${activePhase.title} execution logs`}
                    className="flex flex-col gap-2 p-3.5"
                    style={{
                      backgroundColor: "var(--bg-base)",
                      border: "2px solid var(--border-pixel)",
                    }}
                  >
                    {activePhase.logs.map((log, index) => (
                      <motion.li
                        key={log}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, x: -6 }
                        }
                        animate={{ opacity: 1, x: 0 }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : {
                                duration: 0.12,
                                delay: index * 0.05,
                                ease: "linear",
                              }
                        }
                        className="font-mono text-xs leading-relaxed sm:text-sm"
                        style={{ color: "var(--text-muted)" }}
                      >
                        <span
                          aria-hidden="true"
                          style={{ color: "var(--accent-primary)" }}
                        >
                          &gt;{" "}
                        </span>
                        {log}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Phase Tags */}
                  <ul
                    aria-label={`${activePhase.title} focus areas`}
                    className="flex flex-wrap gap-2 pt-1"
                  >
                    {activePhase.tags.map((tag) => (
                      <li
                        key={tag}
                        className="font-mono px-2.5 py-1 text-xs"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          color: "var(--text-primary)",
                          border: "1px solid var(--border-pixel)",
                        }}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Agentic Engineering Stack Matrix */}
      <div className="pixel-panel mt-8 p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3
            className="font-display text-sm tracking-wider uppercase sm:text-base"
            style={{ color: "var(--text-primary)" }}
          >
            Agentic Engineering Stack Matrix
          </h3>
          <span
            className="font-mono text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            {WORKFLOW_STACK_TAGS.length} MODULES_EQUIPPED
          </span>
        </div>

        <ul
          aria-label="Agentic engineering stack"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
        >
          {WORKFLOW_STACK_TAGS.map((stackTag) => (
            <li
              key={stackTag}
              className="font-mono flex items-center gap-2 px-3 py-2 text-xs sm:text-sm"
              style={{
                backgroundColor: "var(--bg-elevated)",
                color: "var(--text-primary)",
                border: "2px solid var(--border-pixel)",
                boxShadow: "2px 2px 0px var(--shadow-pixel)",
              }}
            >
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0"
                style={{ backgroundColor: "var(--accent-primary)" }}
              />
              <span className="truncate">{stackTag}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
