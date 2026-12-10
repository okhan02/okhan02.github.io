# Osama Khan — Portfolio Design Specification

## 1. Concept & Vision
**Theme:** *Minecraft Voxel Craft × Agentic Engineering*  
A tactile, blocky, nostalgic Minecraft-inspired interface infused with modern, sleek AI-agent telemetry. The site treats your work like a living sandbox world—combining the creativity of building block-by-block with the speed and autonomy of AI agents.

- **Day Mode ("Overworld Daylight"):** Clean, airy, high-contrast light palette inspired by clear skies and stone/iron craft.
- **Night Mode ("End Portal / Twilight"):** Deep, rich purples, indigos, and magenta accents inspired by enchanted gear, obsidian, and agentic neural pathways.

---

## 2. Identity & Core Copy

- **Name:** Osama Khan
- **Education:** Currently pursuing **MS in Cyber Security**
- **Roles / Badges:**
  - `AI Product Builder / Agentic Engineer`
  - `AI-Native Builder / Agentic Builder`
- **Headline:**  
  > **I build ideas with soul, powered by AI agents.**
- **Subheadline:**  
  > Taking original concepts from zero to production—blending agentic speed with human taste and craft.
- **Social & Links:**
  - **GitHub:** [github.com/okhan02](https://github.com/okhan02)
  - **LinkedIn:** [linkedin.com/in/osamakhan02](https://www.linkedin.com/in/osamakhan02/)

---

## 3. Color System (Day / Night Biome Cycle)

### 🌙 Night Mode (Default / Enchanted Theme)
Source: [Color Hunt — `#1D356D` `#52366F` `#86396E` `#C23E73`](https://colorhunt.co/palette/1d356d52366f86396ec23e73)

| Role | Hex | Usage |
| :--- | :--- | :--- |
| **Deep Void / Base BG** | `#1D356D` | Primary page background, skybox base |
| **Obsidian Surface** | `#52366F` | Cards, inventory panels, modal backgrounds |
| **Enchanted Accent** | `#86396E` | Borders, secondary buttons, active tabs, hover states |
| **Agentic Pulse / CTA** | `#C23E73` | Primary buttons, glowing agent status dots, highlights |
| **Text Primary** | `#F8F9FA` | Crisp readable headings and body copy |
| **Text Muted** | `#C5CAE9` | Subheadlines, metadata, timestamps |

### ☀️ Day Mode (Overworld Light Theme)
Source: [Color Hunt Light — `#F9F7F7` `#DBE2EF` `#3F72AF` `#112D4E`](https://colorhunt.co/palette/f9f7f7dbe2ef3f72af112d4e)

| Role | Hex | Usage |
| :--- | :--- | :--- |
| **Cloud / Base BG** | `#F9F7F7` | Primary page background |
| **Iron Block Surface** | `#DBE2EF` | Cards, inventory slots, code blocks |
| **Sky / Diamond Accent** | `#3F72AF` | Primary buttons, links, active XP bars |
| **Bedrock / Text Primary** | `#112D4E` | High-contrast headings, pixel borders, body text |
| **Text Muted** | `#4A5568` | Secondary descriptions, captions |

---

## 4. Typography & Visual Language

### Fonts
- **Display / Headings (Minecraft Feel):** `Silkscreen` or `Press Start 2P` (Google Fonts) for section titles, badges, and hotbar labels.
- **Body Copy (Human Craft & Readability):** `Space Grotesk` or `Inter` so longer text remains effortless to read.
- **Agentic / Code / Telemetry:** `JetBrains Mono` for terminal logs, agent status tickers, and project tags.

### UI Aesthetics
- **Chunky Pixel Borders:** Hard `2px`–`4px` solid borders with stepped 3D bevel shadows (`box-shadow: 4px 4px 0px ...`) instead of blurry drop shadows.
- **Minecraft HUD Elements:**
  - **Hotbar Navigation:** A fixed bottom or top 9-slot inventory bar for navigating sections (`Spawn`, `About`, `Quests`, `Craft`, `Portal`) plus a **Day/Night Clock** toggle slot.
  - **Agentic Touch:** Subtle live status indicators (e.g., `[AGENT_ONLINE]`, pulsing `#C23E73` / `#3F72AF` dots, and a miniature command-block terminal).

---

## 5. Avatar & Player Card Design
- **Asset:** Use your portrait (`image_2afc3a.jpg`).
- **Presentation:** Display inside a **Minecraft Inventory Player Card** in the Hero or About section:
  - Frame the portrait with a crisp pixel-bevel border.
  - Remove or replace the bright blue photo background with a subtle gradient matching the active theme (Day sky or Night enchanted nebula) so it integrates seamlessly.
  - Display RPG-style metadata beside/below the portrait:
    - **Player:** `Osama Khan`
    - **Class:** `Agentic Engineer`
    - **Guild / Education:** `MS in Cyber Security`
    - **Status:** `🟢 Building in Production`

---

## 6. Page Architecture & Sections

### 1. Hero Section ("Spawn Point")
- **Top Status Bar:** Live agentic ticker: `> initializing osama_khan.world --mode=agentic`
- **Main Content:**
  - Role pill badges: `AI Product Builder / Agentic Engineer` • `AI-Native Builder / Agentic Builder`
  - **H1:** *"I build ideas with soul, powered by AI agents."*
  - **Subheadline:** *"Taking original concepts from zero to production—blending agentic speed with human taste and craft."*
  - **CTAs:**
    - Primary: `Explore Active Builds` (scrolls to Projects)
    - Secondary: `Connect on LinkedIn` / `GitHub`
- **Right Side:** Your styled **Player Card** with `image_2afc3a.jpg` and animated floating voxel blocks / agent nodes.

### 2. About & Stats ("Character Sheet")
- **Bio:** A concise narrative explaining your unique intersection: pursuing an **MS in Cyber Security** while engineering **AI-native products**. Highlight how security-first thinking meets rapid agentic execution and human taste.
- **XP / Skill Bars (Minecraft Experience Bar Style):**
  - Agentic Workflows & Orchestration
  - Full-Stack AI Product Engineering
  - Cyber Security & Secure Architecture
  - Zero-to-One Craft & UI Taste

### 3. Current Products in Progress ("Active Quests / Crafting Table")
Displayed as interactive **Enchanted Item Cards** with a `🚧 IN PROGRESS` pixel badge and GitHub links:

1. **MediaForge-Studio**
   - **Repo:** [github.com/okhan02/MediaForge-Studio](https://github.com/okhan02/MediaForge-Studio)
   - **Tag:** `AI Product` • `In Progress`
   - **Card Detail:** Highlight it as a next-gen media creation/processing studio built with agentic workflows. Include a `View Source ->` pixel button.
2. **LogoForge**
   - **Repo:** [github.com/okhan02/logoforge](https://github.com/okhan02/logoforge)
   - **Tag:** `AI-Native Tool` • `In Progress`
   - **Card Detail:** Highlight it as an intelligent brand & logo generation engine blending AI speed with human design taste. Include a `View Source ->` pixel button.

### 4. The Agentic Workflow ("Command Block")
- A sleek, interactive **Command Block Terminal** showing how you take ideas from zero to production:
  1. `01. Concept & Soul` — Defining the human problem and taste.
  2. `02. Agentic Orchestration` — Deploying AI agents to scaffold, iterate, and test at high velocity.
  3. `03. Security & Craft` — Hardening with Cyber Security principles and polishing the UX.
  4. `04. Production` — Shipping real, usable products.

### 5. Footer ("Multiplayer Portal")
- Direct links styled as Minecraft signs/buttons:
  - **GitHub:** `https://github.com/okhan02`
  - **LinkedIn:** `https://www.linkedin.com/in/osamakhan02/`
- Footer note: *"Crafted with soul & AI agents by Osama Khan."*

---

## 7. Interactive Details & Micro-Interactions
- **Day/Night Cycle Toggle:** Clicking the Minecraft Clock icon smoothly transitions CSS variables between the **Night (`#1D356D`)** and **Day (`#F9F7F7`)** palettes.
- **Button Press Physics:** Buttons shift `2px` down-right on click, mimicking tactile Minecraft UI buttons.
- **Enchantment Shimmer:** Subtle diagonal light sweep on hover over your `MediaForge-Studio` and `LogoForge` project cards.

---

## 8. Recommended Tech Stack
- **Framework:** Next.js (App Router) or Vite + React
- **Styling:** Tailwind CSS (with custom CSS variables for Day/Night palettes and pixel-shadow utilities)
- **Icons:** `lucide-react` or custom 16x16 pixel SVG icons
- **Animations:** Framer Motion (snappy, stepped transitions for a retro-modern feel)