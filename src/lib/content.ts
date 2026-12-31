// All site copy lives here. Facts only; do not add claims beyond the brief.

export const site = {
  name: "Shradha Thakur",
  initials: "ST",
  title: "Shradha Thakur | DevRel and release engineering",
  awayTitle: "Still in tune. Come back?",
  description:
    "I build the pipelines, tools and docs that help teams ship software safely. Electrical Engineering student at IIT Roorkee.",
  url: "https://setusher.github.io",
  email: "shradhath08@gmail.com",
  github: "https://github.com/setusher",
  linkedin: "https://www.linkedin.com/in/shradha-thakur-7b611a333/",
  location: "Roorkee, India",
};

export const ui = {
  skip: "Skip to content",
  navLabel: "Primary",
  soundOn: "Turn sound on",
  soundOff: "Turn sound off",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  menuLabel: "Site menu",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "what", label: "What I do" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  status: "Developer Relations & Product Intern at Lexsi Labs",
  location: "Roorkee, India",
  intro:
    "I build the pipelines, tools and docs that help teams ship software safely. Electrical Engineering student at IIT Roorkee.",
  primaryCta: "See my work",
  secondaryCta: "Get in touch",
  guitarLabel: "Playable guitar",
  guitarHint: "Drag across the strings, or pick a chord.",
  play: "Play a tune",
  stop: "Stop the tune",
};

export const gate = {
  label: "Welcome",
  tuning: "Tuning up",
  ready: "In tune",
  line: "This site is a guitar. You can play it.",
  withSound: "Enter with sound",
  without: "Enter without",
};

export const about = {
  heading: "Hi, I’m Shradha",
  statement:
    "I’m a third-year Electrical Engineering student at IIT Roorkee who likes the part of software most people only notice when it breaks: releases, reliability, and the docs that get someone unstuck.",
  figures: [
    { value: "70%", label: "fewer post-deployment integration failures, Google" },
    { value: "90%", label: "faster time to first API call, Lexsi Labs" },
    { value: "3,000+", label: "concurrent users supported at peak, IMG" },
    { value: "500+", label: "participants in ACM workshops" },
  ],
  facts: [
    { label: "Degree", value: "B.Tech. in Electrical Engineering, 2024 to 2028" },
    { label: "Availability", value: "Available Feb to Apr 2027" },
  ],
};

export const what = {
  heading: "What I do",
  items: [
    {
      title: "Release engineering",
      text: "Continuous release pipelines with automated blocking signals and test suites, so a bad change stops before production.",
      list: ["CI/CD pipelines", "Release test suites", "Blocking signals"],
    },
    {
      title: "Triage and automation",
      text: "Tools that read the logs first, so the person on call starts with a likely cause instead of a blank page.",
      list: ["AI root-cause analysis", "Log triage", "Operational dashboards"],
    },
    {
      title: "Developer experience",
      text: "Docs, starter kits and code samples that get a developer to a first working call quickly.",
      list: ["Setup guides", "API runbooks", "Open-source starter kits"],
    },
  ],
};

export type DiagramKind = "pipeline" | "spacing" | "pixels";

export type Project = {
  name: string;
  period: string;
  summary: string;
  points: string[];
  stack: string[];
  diagram: DiagramKind;
  github?: string;
  live?: string;
  privateNote?: string;
};

export const work: {
  heading: string;
  projects: Project[];
  moreGithub: string;
  githubLabel: string;
  liveLabel: string;
} = {
  heading: "Things I’ve built",
  projects: [
    {
      name: "SnapCove",
      period: "Dec 2025 to Jan 2026",
      summary: "An automated media pipeline for event photos.",
      points: [
        "An async task queue (Celery, Redis) handles EXIF extraction, AI tagging and auto-watermarking, so nobody sorts by hand.",
        "Role-based access control and a three-stage flow keep asset delivery reliable.",
      ],
      stack: ["React", "Django REST", "Celery", "Redis", "PyTorch"],
      diagram: "pipeline",
      github: "https://github.com/setusher/SnapCove",
    },
    {
      name: "FeynLearn",
      period: "Sept to Oct 2026",
      summary: "Explain a topic to an AI learner and see which ideas are solid, shaky or missing.",
      points: [
        "Four schema-validated REST endpoints (Zod) with automated LLM fallback handling.",
        "Local-first IndexedDB storage and SM-2 scheduling, with no external database.",
      ],
      stack: ["Next.js", "TypeScript", "Zod", "IndexedDB"],
      diagram: "spacing",
      live: "https://feyn-learn.vercel.app",
    },
    {
      name: "ShySnap",
      period: "Jun to Jul 2025",
      summary: "A privacy-first photo sharing app that blurs faces on the device.",
      points: [
        "Face detection moved from backend servers to on-device ML Kit, cutting server load, cloud costs and latency.",
        "A Flask backend with Firebase Auth and Firestore handles secondary image processing and state.",
      ],
      stack: ["Flutter", "ML Kit", "OpenCV", "Flask"],
      diagram: "pixels",
      privateNote: "Private repository",
    },
  ],
  moreGithub: "More on GitHub",
  githubLabel: "GitHub",
  liveLabel: "Live site",
};

export type Award = {
  medal: "silver" | "bronze";
  event: string;
  detail: string;
};

export type Role = {
  org: string;
  role: string;
  place: string;
  period: string;
  points: string[];
};

export const experience = {
  heading: "Where I’ve worked",
  jobs: [
    {
      org: "Lexsi Labs",
      role: "Developer Relations & Product Intern",
      place: "Remote",
      period: "Oct 2026 to Present",
      points: [
        "Wrote technical documentation, setup guides and API runbooks that standardized complex workflows for external teams.",
        "Built open-source starter kits and validation code samples, reducing time to first API call by 90%.",
        "Triaged issues and logs from external users, reproduced bugs and worked with engineering to prioritize reliability fixes.",
      ],
    },
    {
      org: "Google",
      role: "Associate Software Developer Intern",
      place: "Bengaluru, India",
      period: "May to July 2026",
      points: [
        "Built a continuous release pipeline for high-traffic core services.",
        "Engineered automated blocking signals and release test suites in CI/CD, cutting post-deployment integration failures by 70%.",
        "Launched an AI root-cause analysis tool that parses production logs and signals, reducing manual diagnosis for on-call engineers.",
      ],
    },
    {
      org: "GydeXP",
      role: "Technical Support & Product Solutions Intern",
      place: "Remote",
      period: "Aug to Dec 2025",
      points: [
        "Built operational monitoring dashboards (Next.js, Nest.js) for internal ops teams.",
        "Developed Python automation and backend services (LiveKit, Gemini API) for end-to-end scheduling.",
        "Cut voice response latency by 90% by integrating Deepgram STT and Cartesia TTS.",
      ],
    },
  ] satisfies Role[],
  campusHeading: "On campus",
  campus: [
    {
      org: "Information Management Group (IMG)",
      role: "Project Associate",
      place: "IIT Roorkee",
      period: "Feb 2025 to Present",
      points: [
        "Backend scaling and database query optimization that kept services up for 3,000+ concurrent users during registration spikes.",
        "Maintains enterprise services used by 5,000+ students and faculty.",
      ],
    },
    {
      org: "ACM Student Chapter",
      role: "Executive Member",
      place: "IIT Roorkee",
      period: "Apr 2025 to Mar 2026",
      points: [
        "Mentored junior developers on Git workflows, open-source contribution and debugging, across workshops with 500+ participants.",
      ],
    },
  ] satisfies Role[],
  awardsHeading: "Awards",
  awards: [
    {
      medal: "bronze",
      event: "15th Inter-IIT Tech Meet, 2026",
      detail: "Embedded Systems, low-prep problem statement",
    },
    {
      medal: "silver",
      event: "14th Inter-IIT Tech Meet",
      detail: "ISRO Geospatial Mid-Prep problem statement",
    },
    {
      medal: "silver",
      event: "Hack-a-tone 2025",
      detail: "Organized by IIT Delhi",
    },
  ] satisfies Award[],
};

export const skills = {
  heading: "My pedalboard",
  line: "The tools I reach for. Stomp on one.",
  groups: [
    {
      name: "DevOps & Infrastructure",
      items: [
        "Git",
        "Linux command line",
        "CI/CD pipelines",
        "Automated testing",
        "Release engineering",
        "Celery",
        "Redis",
      ],
    },
    {
      name: "Languages & Scripting",
      items: ["Python", "Bash", "C++", "JavaScript", "TypeScript", "SQL"],
    },
    {
      name: "Backend, Cloud & APIs",
      items: [
        "Node.js",
        "Express",
        "Nest.js",
        "Django REST",
        "Flask",
        "REST APIs",
        "Firebase",
        "Gemini API",
        "LiveKit",
      ],
    },
    {
      name: "Observability & Docs",
      items: [
        "Root-cause analysis",
        "Log triage",
        "Operational dashboards",
        "Technical runbooks",
        "Setup guides",
      ],
    },
  ],
};

export const contact = {
  heading: "Let’s ship something",
  line: "Have a role, a project or a question? Email is the quickest way to reach me.",
  form: {
    name: "Your name",
    message: "Your message",
    send: "Write the email",
    hint: "Opens your email app with the message filled in.",
    subject: "Hello from",
  },
  copyLabel: "Copy email",
  copiedLabel: "Copied",
  links: [
    { label: "GitHub", href: site.github },
    { label: "LinkedIn", href: site.linkedin },
  ],
};

export const footer = {
  copyright: "© 2026 Shradha Thakur",
  builtWith: "Built with Mason",
  siteHeading: "On this page",
  elsewhereHeading: "Elsewhere",
  projectsHeading: "Projects",
  backToTop: "Back to top",
};
