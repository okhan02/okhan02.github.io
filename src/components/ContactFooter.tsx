import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Code2, Copy, Globe, Mail } from "lucide-react";
import { CONTACT_LINKS } from "../data/portfolio";
import { PortalIcon } from "./PixelIcons";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    const email = CONTACT_LINKS.email.address;
    let success = false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    }
  };

  return (
    <footer
      id="portal"
      aria-labelledby="portal-heading"
      className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-28 sm:pb-32"
    >
      <div className="pixel-panel p-6 sm:p-8 lg:p-10">
        {/* Section Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 mb-3 border-2 border-[var(--border-pixel)] bg-[var(--bg-terminal)] font-mono text-xs text-[var(--text-muted)]">
              <PortalIcon size={16} />
              <span>[MULTIPLAYER_PORTAL]</span>
            </div>
            <h2
              id="portal-heading"
              className="font-display text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]"
            >
              Multiplayer Portal
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[var(--text-muted)]">
            Open a direct channel to collaborate on AI-native products, agentic
            workflows, or security-first engineering.
          </p>
        </div>

        {/* Minecraft Sign / Portal Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* GitHub Portal */}
          <a
            href={CONTACT_LINKS.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn justify-between bg-[var(--bg-elevated)] text-[var(--text-primary)] p-4 sm:p-5 text-left hover:border-[var(--accent-primary)]"
          >
            <div className="flex items-start gap-3 min-w-0">
              <span className="p-2 border-2 border-[var(--border-pixel)] bg-[var(--bg-surface)] text-[var(--accent-primary)] shrink-0">
                <Code2 className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-sm text-[var(--text-primary)]">
                  {CONTACT_LINKS.github.label}
                </div>
                <div className="mt-1 font-mono text-xs text-[var(--text-muted)] truncate">
                  {CONTACT_LINKS.github.handle}
                </div>
              </div>
            </div>
            <ArrowUpRight
              className="w-4 h-4 shrink-0 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
          </a>

          {/* LinkedIn Portal */}
          <a
            href={CONTACT_LINKS.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn justify-between bg-[var(--bg-elevated)] text-[var(--text-primary)] p-4 sm:p-5 text-left hover:border-[var(--accent-primary)]"
          >
            <div className="flex items-start gap-3 min-w-0">
              <span className="p-2 border-2 border-[var(--border-pixel)] bg-[var(--bg-surface)] text-[var(--accent-primary)] shrink-0">
                <Globe className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-sm text-[var(--text-primary)]">
                  {CONTACT_LINKS.linkedin.label}
                </div>
                <div className="mt-1 font-mono text-xs text-[var(--text-muted)] truncate">
                  {CONTACT_LINKS.linkedin.handle}
                </div>
              </div>
            </div>
            <ArrowUpRight
              className="w-4 h-4 shrink-0 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
          </a>

          {/* Email Portal + Copy Button */}
          <div className="border-2 border-[var(--border-pixel)] bg-[var(--bg-elevated)] shadow-[4px_4px_0px_var(--shadow-pixel)] p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <span className="p-2 border-2 border-[var(--border-pixel)] bg-[var(--bg-surface)] text-[var(--accent-primary)] shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-sm text-[var(--text-primary)]">
                  {CONTACT_LINKS.email.label}
                </div>
                <div className="mt-1 font-mono text-xs text-[var(--text-muted)] break-all">
                  {CONTACT_LINKS.email.address}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={CONTACT_LINKS.email.mailto}
                className="pixel-btn flex-1 bg-[var(--accent-primary)] text-[#F8F9FA] px-3 py-1.5 font-display text-xs"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Send Email</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="pixel-btn bg-[var(--bg-surface)] text-[var(--text-primary)] px-3 py-1.5 font-display text-xs"
              >
                {copied ? (
                  <>
                    <Check
                      className="w-3.5 h-3.5 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
          </div>
        </div>

        {/* Footer Attribution */}
        <div className="mt-8 pt-6 border-t-2 border-[var(--border-pixel)]/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="font-sans text-sm font-medium text-[var(--text-primary)]">
            Crafted with soul &amp; AI agents by Osama Khan.
          </p>
          <p className="font-mono text-xs text-[var(--text-muted)] flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block w-2 h-2 bg-[var(--accent-primary)] animate-pulse"
            />
            <span>WORLD_SEED: OSAMA_KHAN // PORTAL_READY</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
