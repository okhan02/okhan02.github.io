export interface PlayerProfile {
  name: string;
  classTitle: string;
  education: string;
  status: string;
  avatarSrc: string;
  tickerCommand: string;
  roles: string[];
  headline: string;
  subheadline: string;
  bio: string[];
}

export interface SkillBar {
  id: string;
  name: string;
  level: number;
  maxLevel: number;
  xpPercent: number;
  category: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  repoUrl: string;
  status: "IN PROGRESS";
  tags: string[];
  stack: string[];
  slotNumber: string;
}

export interface WorkflowPhase {
  id: string;
  step: string;
  title: string;
  command: string;
  summary: string;
  logs: string[];
  tags: string[];
}

export interface ContactLinks {
  github: {
    label: string;
    handle: string;
    url: string;
  };
  linkedin: {
    label: string;
    handle: string;
    url: string;
  };
  email: {
    label: string;
    address: string;
    mailto: string;
  };
}

export const PLAYER_PROFILE: PlayerProfile = {
  name: "Osama Khan",
  classTitle: "Agentic Engineer",
  education: "MS in Cyber Security",
  status: "Building in Production",
  avatarSrc: "/image_2afc3a.jpg",
  tickerCommand: "> initializing osama_khan.world --mode=agentic",
  roles: [
    "AI Product Builder / Agentic Engineer",
    "AI-Native Builder / Agentic Builder",
  ],
  headline: "I build ideas with soul, powered by AI agents.",
  subheadline:
    "Taking original concepts from zero to production—blending agentic speed with human taste and craft.",
  bio: [
    "Currently pursuing an MS in Cyber Security while engineering AI-native products from the ground up.",
    "I treat software like a living sandbox: pairing multi-agent orchestration and rapid execution with security-first architecture and deliberate UI taste.",
  ],
};

export const SKILL_BARS: SkillBar[] = [
  {
    id: "agentic-workflows",
    name: "Agentic Workflows & Orchestration",
    level: 94,
    maxLevel: 100,
    xpPercent: 94,
    category: "Core Engine",
    detail: "Multi-agent pipelines, tool calling, structured autonomy, and verification loops.",
  },
  {
    id: "fullstack-ai",
    name: "Full-Stack AI Product Engineering",
    level: 90,
    maxLevel: 100,
    xpPercent: 90,
    category: "Production",
    detail: "End-to-end TypeScript, React, Python, and inference-backed product systems.",
  },
  {
    id: "cyber-security",
    name: "Cyber Security & Secure Architecture",
    level: 88,
    maxLevel: 100,
    xpPercent: 88,
    category: "Defense",
    detail: "Threat modeling, boundary hardening, least-privilege design, and MS-level security rigor.",
  },
  {
    id: "zero-to-one-craft",
    name: "Zero-to-One Craft & UI Taste",
    level: 92,
    maxLevel: 100,
    xpPercent: 92,
    category: "Craft",
    detail: "Tactile interfaces, intentional typography, and shipping products that feel alive.",
  },
];

export const ACTIVE_PROJECTS: ProjectItem[] = [
  {
    id: "mediaforge-studio",
    name: "MediaForge-Studio",
    tagline: "Next-gen media creation & processing studio built with agentic workflows.",
    description:
      "An AI-native media workbench designed to orchestrate multi-step generation, transformation, and asset pipelines with speed and human creative control.",
    repoUrl: "https://github.com/okhan02/MediaForge-Studio",
    status: "IN PROGRESS",
    tags: ["AI Product", "In Progress"],
    stack: ["TypeScript", "React", "Agentic Pipelines", "Media Processing"],
    slotNumber: "01",
  },
  {
    id: "logoforge",
    name: "LogoForge",
    tagline: "Intelligent brand & logo generation engine blending AI speed with human design taste.",
    description:
      "A focused brand identity studio that pairs agentic iteration with crisp vector/visual taste so founders can craft memorable marks in minutes.",
    repoUrl: "https://github.com/okhan02/logoforge",
    status: "IN PROGRESS",
    tags: ["AI-Native Tool", "In Progress"],
    stack: ["TypeScript", "AI Generation", "Design Systems", "Brand Craft"],
    slotNumber: "02",
  },
];

export const WORKFLOW_PHASES: WorkflowPhase[] = [
  {
    id: "concept-soul",
    step: "01",
    title: "01. Concept & Soul",
    command: "/command-block init --phase=concept-soul",
    summary: "Defining the human problem, product taste, and core experience before a single prompt runs.",
    logs: [
      "[SOUL] Framing user friction & sharpest 0->1 value prop",
      "[TASTE] Establishing visual language, interaction feel & constraints",
      "[SPEC] Locking scope so agents build with purpose, not noise",
    ],
    tags: ["Product Vision", "Human Taste", "Problem Framing"],
  },
  {
    id: "agentic-orchestration",
    step: "02",
    title: "02. Agentic Orchestration",
    command: "/command-block run --phase=agentic-orchestration",
    summary: "Deploying specialized AI agents to scaffold, iterate, and test at high velocity.",
    logs: [
      "[ORCHESTRATOR] Spawning parallel builder & verifier agents",
      "[ITERATE] Tight feedback loops across UI, API & data layers",
      "[VERIFY] Automated typechecks, builds & deterministic assertions",
    ],
    tags: ["Multi-Agent", "Tool Calling", "Rapid Iteration", "TypeScript"],
  },
  {
    id: "security-craft",
    step: "03",
    title: "03. Security & Craft",
    command: "/command-block audit --phase=security-craft",
    summary: "Hardening with Cyber Security principles and polishing every pixel of the UX.",
    logs: [
      "[SEC_AUDIT] Threat-modeling inputs, auth & execution boundaries",
      "[CRAFT] Refining micro-interactions, contrast & tactile feedback",
      "[HARDEN] Eliminating edge-case regressions before release",
    ],
    tags: ["MS Cyber Security", "Threat Modeling", "UX Polish", "A11y"],
  },
  {
    id: "production",
    step: "04",
    title: "04. Production",
    command: "/command-block deploy --phase=production",
    summary: "Shipping real, usable products to the world with telemetry and continuous polish.",
    logs: [
      "[BUILD] Clean bundle verified — zero warnings, zero regressions",
      "[SHIP] Deployed to production with live agentic observability",
      "[STATUS] Ready for real users — iterating on live signal",
    ],
    tags: ["CI/CD", "React", "Vite", "Tailwind CSS", "Framer Motion"],
  },
];

export const WORKFLOW_STACK_TAGS: string[] = [
  "TypeScript",
  "React",
  "Python",
  "Agentic Orchestration",
  "Tailwind CSS",
  "Framer Motion",
  "Cyber Security",
  "Zero-to-One Product",
];

export const CONTACT_LINKS: ContactLinks = {
  github: {
    label: "GitHub",
    handle: "github.com/okhan02",
    url: "https://github.com/okhan02",
  },
  linkedin: {
    label: "LinkedIn",
    handle: "linkedin.com/in/osamakhan02",
    url: "https://www.linkedin.com/in/osamakhan02/",
  },
  email: {
    label: "Email",
    address: "okhan0305@gmail.com",
    mailto: "mailto:okhan0305@gmail.com",
  },
};
