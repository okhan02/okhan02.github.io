import { ThemeProvider } from "./context/ThemeContext";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { WorkflowSection } from "./components/WorkflowSection";
import { ContactFooter } from "./components/ContactFooter";
import { HotbarNav } from "./components/HotbarNav";

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] selection:bg-[var(--accent-primary)] selection:text-[#F8F9FA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 pixel-btn bg-[var(--accent-primary)] text-[#F8F9FA] px-4 py-2 font-display text-xs"
        >
          Skip to main content
        </a>

        <main id="main-content" className="relative overflow-x-clip">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <WorkflowSection />
        </main>

        <ContactFooter />
        <HotbarNav />
      </div>
    </ThemeProvider>
  );
}

export default App;
