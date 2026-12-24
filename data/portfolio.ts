/** One labelled fact in a case study. Claims here are limited to what has been checked against the project repositories; do not add claims without verification. */
export type Spec = { label: string; value: string };

/** A box in an architecture diagram. Keep labels short; the layout is left to right. */
export type ArchNode = {
  id: string;
  label: string;
  kind: "client" | "service" | "store" | "external";
};

/** A directed connection between two nodes (by id), with an optional label. */
export type ArchEdge = { from: string; to: string; label?: string };

/** Owner-supplied architecture facts for one project. */
export type Architecture = {
  nodes: ArchNode[];
  edges: ArchEdge[];
  caption: string;
};

/** Owner-written note ("what I'd do differently"). Never write this on the owner's behalf. */
export type Reflection = { body: string };

/**
 * Gate for content that needs the owner's confirmation. Only `"confirmed"`
 * values render; anything else is ignored, so unconfirmed diagrams and notes
 * can never reach production.
 */
export type Confirmed<T> = { status: "confirmed" | "placeholder"; value: T };

/**
 * One skill. `usedIn` lists project names only where the owner has verified
 * the pairing; leave it out otherwise. Never infer it.
 */
export type SkillItem = { name: string; usedIn?: string[] };

/** One education entry. `coursework` is rendered only when it has items; never fill it in without the owner's list. */
export type EducationItem = {
  period: string;
  institution: string;
  cgpa: string;
  description: string;
  coursework: string[];
};

export type CaseStudy = {
  slug: "campussync" | "cuma";
  /** Selects the small project marker colour (CampusSync cyan, CUMA violet). */
  marker: "campussync" | "cuma";
  title: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  repo: string;
  /** Optional live demo: link, plus a short note shown beside it. Only owner-verified. */
  liveUrl?: string;
  liveNote?: string;
  specs: Spec[];
  architecture?: Confirmed<Architecture>;
  reflection?: Confirmed<Reflection>;
};

export const siteConfig = {
  name: "Abhishek Pandey",
  siteUrl: "https://portfolio-topaz-beta-91.vercel.app/",
  location: "India / Remote",
  tagline:
    "Software Engineer focused on Python backend and API development, full-stack applications, database integration, and practical AI service integration.",
  heroStatline:
    "Software Engineer | Python Backend & Full-Stack Development | AI-Integrated Applications",
  navigation: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "More Projects", href: "#additional-projects" },
    { label: "Education", href: "#education" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" },
  ],
  social: {
    github: "https://github.com/Abhishek-Pandey786",
    linkedin: "https://www.linkedin.com/in/abhishek-pandey-a4534a23b",
    leetcode: "https://leetcode.com/u/Abhishek8122",
    email: "mailto:abhipa233@gmail.com",
    emailLabel: "abhipa233@gmail.com",
  },
  about: {
    eyebrow: "About me",
    title: "Software Engineer focused on backend and full-stack development",
    description:
      "I build Python backends and APIs, full-stack applications with database integrations, and practical features that connect applications to AI services.",
    highlights: [
      {
        title: "Python Backend & APIs",
        description:
          "Building API-backed applications with Python, FastAPI, and relational databases.",
        icon: "server",
      },
      {
        title: "Full-Stack Development",
        description:
          "Connecting React interfaces with Node.js or Python backends and database workflows.",
        icon: "code",
      },
      {
        title: "AI-Integrated Applications",
        description:
          "Integrating Gemini services and evaluating language model outputs for correctness, reasoning, instruction following, and safety.",
        icon: "brain",
      },
    ],
  },
  skills: {
    title: "Technical skills",
    description:
      "Core languages, frameworks, databases, and tools for backend, full-stack, and AI-integrated application development.",
    groups: [
      {
        title: "Languages",
        icon: "code",
        items: [
          { name: "Python", usedIn: ["CampusSync", "CUMA", "Education Platform", "TheraScape"] },
          { name: "JavaScript" },
          { name: "TypeScript", usedIn: ["This portfolio"] },
          { name: "Java", usedIn: ["Punch It"] },
          { name: "SQL", usedIn: ["CUMA"] },
          { name: "C/C++" },
        ],
      },
      {
        title: "Backend & APIs",
        icon: "server",
        items: [
          { name: "FastAPI", usedIn: ["CampusSync"] },
          { name: "Flask", usedIn: ["CUMA", "Education Platform", "TheraScape"] },
          { name: "Node.js", usedIn: ["CUMA"] },
          { name: "Express.js", usedIn: ["CUMA"] },
          { name: "REST APIs", usedIn: ["CampusSync", "CUMA", "Education Platform"] },
          { name: "JWT Authentication", usedIn: ["CampusSync"] },
          { name: "RBAC", usedIn: ["CampusSync"] },
          { name: "OOP" },
          { name: "Microservices Architecture", usedIn: ["Education Platform"] },
        ],
      },
      {
        title: "Frontend",
        icon: "layout",
        items: [
          { name: "React.js", usedIn: ["CampusSync", "CUMA"] },
          { name: "Next.js", usedIn: ["This portfolio"] },
          { name: "HTML5" },
          { name: "CSS3" },
          { name: "Tailwind CSS", usedIn: ["This portfolio"] },
        ],
      },
      {
        title: "Databases & Data",
        icon: "database",
        items: [
          { name: "PostgreSQL", usedIn: ["CampusSync"] },
          { name: "MySQL", usedIn: ["CUMA"] },
          { name: "MongoDB", usedIn: ["Education Platform"] },
          { name: "SQLite", usedIn: ["Punch It"] },
          { name: "Firebase" },
          { name: "SQL Query Design" },
          { name: "pandas" },
          { name: "NumPy" },
          { name: "scikit-learn", usedIn: ["CampusSync"] },
        ],
      },
      {
        title: "Tools & Infrastructure",
        icon: "wrench",
        items: [
          { name: "Git" },
          { name: "GitHub" },
          { name: "Docker", usedIn: ["CampusSync"] },
          { name: "Docker Compose", usedIn: ["CampusSync", "Education Platform"] },
          { name: "Postman" },
          { name: "AWS Fundamentals" },
          { name: "CI/CD (Basic)" },
        ],
      },
      {
        title: "AI & Evaluation",
        icon: "brain",
        items: [
          { name: "Gemini API", usedIn: ["CampusSync", "CUMA", "TheraScape"] },
          { name: "LLM Evaluation", usedIn: ["Ethara AI"] },
          { name: "Prompt Analysis" },
          { name: "AI-Generated Code Evaluation" },
          { name: "ML Classification", usedIn: ["CampusSync"] },
        ],
      },
    ],
  },
  experience: {
    title: "LLM post-training support at Ethara AI",
    description:
      "Internship work focused on data preparation, output evaluation, and analysis of model response failures.",
    roles: [
      {
        title: "LLM Post-Training Intern",
        org: "Ethara AI",
        duration: "January 27, 2026 – May 12, 2026 · Remote",
        description:
          "Supported LLM post-training workflows through data preparation and evaluation tasks.",
        highlights: [
          "Evaluated AI-generated outputs for correctness, reasoning accuracy, instruction following, and safety.",
          "Analyzed incorrect model responses, edge cases, and recurring failure patterns.",
          "Contributed to evaluation guidelines, standard operating procedures, and quality benchmarks.",
        ],
        stack: [
          "LLM Evaluation",
          "Data Preparation",
          "Failure Analysis",
          "Evaluation Guidelines",
        ],
      },
    ],
  },
  projects: {
    title: "Backend, full-stack, and AI-integrated projects",
    description:
      "Project work spanning REST APIs, database workflows, full-stack applications, and AI service integration.",
    featured: [
      {
        title: "CampusSync",
        category: "Workflow Automation",
        description:
          "A campus service-request system with a FastAPI backend, React frontend and PostgreSQL, using role-based access, a six-stage workflow and SLA alerts.",
        highlights: [
          "Built and deployed a FastAPI, React and PostgreSQL service-request system on Render, Vercel and Neon, with 30+ REST endpoints across five routers, JWT authentication, bcrypt password hashing, student/admin role-based access and rate limiting.",
          "Implemented a six-stage request workflow with action log and stage history, an admin-run SLA scan that flags at-risk and breached requests with escalation history, and Gemini-generated prediction explanations with a fallback.",
          "Fixed security and reliability bugs (admin self-registration, a Postgres datetime crash, colliding request numbers) with 95 pytest tests, redesigned the responsive React UI, and cut initial JavaScript from about 700 kB to 234 kB through route-level code splitting.",
        ],
        stack: [
          "Python",
          "FastAPI",
          "PostgreSQL",
          "React",
          "scikit-learn",
          "Gemini 2.0 Flash",
          "Docker Compose",
        ],
        repo: "https://github.com/Abhishek-Pandey786/campus-sync-workflow-automation",
        liveUrl: "https://campussync-nu.vercel.app/",
        liveNote: "Free-tier hosting: the first load can take about a minute.",
        slug: "campussync",
        marker: "campussync",
        // Claims here are limited to what has been checked against the project repositories; do not add claims without verification.
        specs: [
          { label: "Endpoints", value: "30+ across 5 routers" },
          {
            label: "Authentication",
            value: "JWT, bcrypt, student and admin roles, rate limiting",
          },
          {
            label: "Database",
            value: "PostgreSQL 15; six-stage workflow with action log and stage history",
          },
          {
            label: "Alerts",
            value:
              "Admin-run SLA scan (at-risk at 75% of SLA, or breached) with escalation history",
          },
          {
            label: "Prediction",
            value:
              "Prototype delay model trained on synthetic data, with Gemini-written explanations",
          },
          { label: "Testing", value: "95 pytest tests" },
          {
            label: "Hosting",
            value: "Backend on Render, frontend on Vercel, database on Neon",
          },
        ],
      } satisfies CaseStudy,
      {
        title: "CUMA",
        category: "Full-Stack & AI Integration",
        description:
          "CUMA (CHRIST University Multilingual AI Assistant) is a multilingual AI assistant with a React frontend, a Node.js/Express backend, and MySQL, plus a separate Flask service for AI-assisted PDF translation, called directly from the React app.",
        highlights: [
          "Implemented 20+ REST endpoints with OTP email verification and JWT-secured password reset.",
          "Implemented MySQL-backed user and OTP workflows.",
          "Implemented concurrent PDF translation with chunking, retry/backoff and an OCR fallback.",
        ],
        stack: [
          "React.js",
          "Node.js",
          "Express.js",
          "Python",
          "MySQL",
          "Gemini API",
          "PyPDF2",
          "Tesseract OCR",
        ],
        repo: "https://github.com/Abhishek-Pandey786/CUMA",
        slug: "cuma",
        marker: "cuma",
        // Claims here are limited to what has been checked against the project repositories; do not add claims without verification.
        specs: [
          { label: "REST API", value: "20+ REST endpoints" },
          {
            label: "Authentication",
            value: "OTP email verification and JWT-secured password reset",
          },
          {
            label: "Database",
            value: "MySQL-backed user and OTP workflows",
          },
          {
            label: "PDF processing",
            value: "Concurrent, in 1,000-character chunks",
          },
          { label: "Concurrency", value: "ThreadPoolExecutor with 3 workers" },
          {
            label: "Resilience",
            value: "Exponential backoff for transient Gemini API failures",
          },
        ],
      } satisfies CaseStudy,
    ],
    additional: [
      {
        title: "Education Platform",
        category: "Microservices Architecture",
        description:
          "Service-oriented backend with student, course, and enrollment CRUD APIs and inter-service communication.",
        stack: ["Python", "Flask", "MongoDB", "REST APIs"],
        repo: "https://github.com/Abhishek-Pandey786/education-platform",
      },
      {
        title: "TheraScape",
        category: "AI Wellness Platform",
        description:
          "Flask backend with Gemini via LangChain and a Unity VR client.",
        stack: ["Flask", "Gemini", "LangChain", "Unity"],
        repo: "https://github.com/Abhishek-Pandey786/therascape-ai-therapy-assistant",
      },
      {
        title: "Operational Analytics Dashboard",
        category: "Operational Analytics",
        description:
          "Visualization tool for monitoring operational metrics and reporting workflows.",
        stack: ["Python", "SQL", "React.js", "PostgreSQL"],
        repo: "https://github.com/Abhishek-Pandey786/operational-analytics",
      },
      {
        title: "Punch It",
        category: "Desktop Application",
        description:
          "Java 21 / JavaFX desktop app with SQLite and calculators.",
        stack: ["Java", "JavaFX", "SQLite", "Maven"],
        repo: "https://github.com/Abhishek-Pandey786/punch-it",
      },
    ],
  },
  education: {
    title: "Master of Computer Applications",
    description: "",
    items: [
      {
        period: "2024 – 2026",
        institution: "CHRIST (Deemed to be University), Bengaluru",
        cgpa: "CGPA: 3.43 / 4.00",
        description:
          "AICTE-approved two-year postgraduate programme in the Department of Computer Science, covering core computing, software development and applied areas such as machine learning and cloud computing.",
        coursework: [],
      },
    ] satisfies EducationItem[],
  },
  resume: {
    title: "Download my resume",
    description:
      "View my education, experience, selected projects, and technical skills.",
    url: "/resume.pdf",
    highlights: [
      "Python Backend & APIs",
      "Full-Stack Development",
      "Database Integration",
      "AI Service Integration",
    ],
  },
  contact: {
    title: "Let's build something together",
    description:
      "Open to software engineering roles.",
    availability:
      "Reach me by email or through the links below.",
  },
  footerTagline:
    "Software Engineer focused on Python backend, full-stack development, and AI-integrated applications.",
  copyright: "2026 Abhishek Pandey. All rights reserved.",
};

/**
 * Section numbers for the numbered, typography-led headings. The hero and the
 * footer are not numbered. `id` matches the section element ids in the page.
 */
export const sectionIndex = [
  { id: "about", number: "01", label: "About" },
  { id: "skills", number: "02", label: "Skills" },
  { id: "experience", number: "03", label: "Experience" },
  { id: "projects", number: "04", label: "Featured projects" },
  { id: "additional-projects", number: "05", label: "Additional projects" },
  { id: "education", number: "06", label: "Education" },
  { id: "resume", number: "07", label: "Resume" },
  { id: "contact", number: "08", label: "Contact" },
] as const;
