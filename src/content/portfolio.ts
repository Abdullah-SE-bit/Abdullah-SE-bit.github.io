import type { SkillIconName } from "@/components/skill-icon";

export const profile = {
  name: "Muhammad Abdullah Adnan",
  university: "FAST-NUCES Islamabad",
  location: "Islamabad, Pakistan",
  email: "chabdullah3506@gmail.com",
  phone: "+923335178603",
  phoneLabel: "+92 333 517 8603",
  github: "https://github.com/Abdullah-SE-bit",
  linkedin: "https://www.linkedin.com/in/abdullah-adnan-660bb1350",
  cv: "/Muhammad-Abdullah-Adnan-CV.pdf",
  summary:
    "I’m a software engineering student at FAST-NUCES Islamabad building full-stack applications for startup ideas. My current projects bring agentic AI workflows, retrieval-augmented generation (RAG), and model fine-tuning into end-to-end products.",
  aspirations:
    "My goal is to become an applied AI engineer, with a focus on multi-agent systems and how agents coordinate across workflows. I’m looking for an internship in applied AI engineering or AI product development, where I can build, evaluate, and ship AI features.",
};

export const education = {
  degree: "BS Software Engineering",
  expectedGraduation: 2028,
  years: [
    {
      year: 2024,
      title: "Fundamentals",
      topics: ["Programming Fundamentals", "Object-Oriented Programming (OOP)", "Software Engineering Principles"],
    },
    {
      year: 2025,
      title: "Data & Architecture",
      topics: ["Data Structures & Algorithms (DSA)", "Database Systems", "Software Design", "Requirements Engineering"],
    },
    {
      year: 2026,
      title: "Advanced Systems & Operations",
      topics: [
        "Artificial Intelligence", "Software Quality Assurance (QA)", "DevOps", "RAGOps", "Docker", "Kubernetes",
      ],
    },
    {
      year: 2027,
      title: "Applied AI & Multi-Agent Systems",
      topics: ["Machine Learning", "Applied AI", "Multi Agentic System", "Neural Networks"],
    },
  ],
};

type SkillItem = { name: string; icons: SkillIconName[]; research?: boolean };

export const skills: { label: string; items: SkillItem[] }[] = [
  { label: "Languages", items: [
    { name: "Python", icons: ["python"] },
    { name: "JavaScript", icons: ["javascript"] },
    { name: "TypeScript", icons: ["typescript"] },
    { name: "HTML & CSS", icons: ["html", "css"] },
    { name: "Java", icons: ["java"] },
    { name: "C", icons: ["c"] },
    { name: "C++", icons: ["cpp"] },
    { name: "C#", icons: ["csharp"] },
  ] },
  { label: "Frameworks", items: [
    { name: "Django", icons: ["django"] },
    { name: "Next.js", icons: ["next"] },
    { name: "React", icons: ["react"] },
    { name: "LangChain", icons: ["langchain"] },
    { name: "LangGraph", icons: ["langgraph"] },
    { name: "RAG", icons: ["rag"] },
    { name: "HF Transformers", icons: ["transformers"], research: true },
    { name: "LoRA / QLoRA", icons: ["adapters"], research: true },
    { name: "Flask", icons: ["flask"] },
    { name: "JavaFX", icons: ["javafx"] },
    { name: "SFML", icons: ["sfml"] },
    { name: ".NET", icons: ["dotnet"] },
  ] },
  { label: "Databases", items: [
    { name: "Supabase", icons: ["supabase"] },
    { name: "PostgreSQL", icons: ["postgres"] },
    { name: "SQL Server", icons: ["sqlserver"] },
    { name: "SQLite", icons: ["sqlite"] },
    { name: "MySQL", icons: ["mysql"] },
  ] },
  { label: "Tools", items: [
    { name: "Codex", icons: ["codex"] },
    { name: "Claude", icons: ["claude"] },
    { name: "Docker", icons: ["docker"] },
    { name: "Kubernetes", icons: ["kubernetes"] },
    { name: "Jenkins", icons: ["jenkins"] },
    { name: "Llama", icons: ["llama"], research: true },
    { name: "HF PEFT", icons: ["huggingface"], research: true },
    { name: "HF TRL", icons: ["huggingface"], research: true },
    { name: "bitsandbytes", icons: ["quantization"], research: true },
    { name: "Git", icons: ["git"] },
    { name: "GitHub", icons: ["github"] },
    { name: "IntelliJ IDEA", icons: ["intellij"] },
    { name: "VS Code", icons: ["vscode"] },
  ] },
];

export const opportunities: {
  title: string;
  description: string;
  icon: "code" | "ai" | "commerce" | "automation";
  project?: ProjectSlug;
}[] = [
  {
    title: "Full-Stack Development",
    description: "Mobile, web, and desktop applications, from responsive interfaces to APIs, databases, and role-based access.",
    icon: "code",
    project: "cat-connect",
  },
  {
    title: "Applied AI & Multi-Agent Systems",
    description: "RAG assistants that answer from your documents, plus multi-agent systems that divide complex tasks and support decisions with evidence.",
    icon: "ai",
    project: "sabaq-ai",
  },
  {
    title: "Headless E-Commerce",
    description: "Custom storefronts connected to a commerce platform for product catalogs, carts, checkout, and order management.",
    icon: "commerce",
  },
  {
    title: "Workflow Automation & AI Integration",
    description: "Connect your tools with AI workflows for document intake, summaries, reporting, and notifications, with human approval where needed.",
    icon: "automation",
    project: "reprolab",
  },
];

export type ProjectSlug =
  | "reprolab" | "fleetpulse-ai" | "sabaq-ai" | "idea-validator" | "cat-connect"
  | "bogo" | "flake";

type Project = {
  slug: ProjectSlug;
  name: string;
  area: string;
  dates?: string;
  summary: string;
  stack: string[];
  repo?: string;
  demo?: string;
  teammates?: string[];
  designCase?: boolean;
  contributionHeading?: string;
  screenshots?: { src: string; alt: string; caption: string }[];
  diagramLabel: string;
  context: string;
  contribution: string[];
  decision: string;
  result: string;
};

export const projects: Project[] = [
  {
    slug: "reprolab",
    name: "ReproLab",
    area: "Reproducible scientific computing",
    dates: "Kiroween 2026 · Resurrection",
    summary: "Runs legacy research software locally and records the inputs, outputs, and settings needed to reproduce each analysis.",
    stack: ["Node.js", "JavaScript", "Docker", "OpenBUGS", "RAG"],
    repo: "https://github.com/Artfever/ReproLab",
    demo: "https://youtu.be/qqIIOOYmX3k",
    diagramLabel: "ReproLab workflow showing inputs entering a local Docker runner, which produces logs, output files with SHA-256 checksums, and a run manifest.",
    context: "Research can be hard to reproduce when old engines depend on retired Python stacks or 32-bit libraries. ReproLab helps researchers rerun analyses on their own machines with the software that originally produced the results.",
    contributionHeading: "How it works",
    contribution: [
      "Runs nine legacy engines in resource-limited, offline Docker containers. OpenBUGS accepts model and data files, while the other engines offer built-in examples.",
      "Records the original engine log, file sizes and SHA-256 checksums, run settings, engine version, and container image identity in downloadable artifacts.",
      "Offers an optional assistant that explains documentation and logs with citations to retrieved passages. Scientific interpretation stays with the researcher.",
    ],
    decision: "Run the original binaries behind a common local interface and save enough information to audit or repeat each run. The results page reports execution state separately from comparisons against reference outputs.",
    result: "For the OpenBUGS Coin example, the recorded posterior mean was 0.66862 versus a known value of 0.6667, within the preset tolerance of 0.01. ReproLab was submitted to the Kiroween 2026 Resurrection category.",
  },
  {
    slug: "fleetpulse-ai",
    name: "FleetPulse AI",
    area: "Predictive maintenance & optimization",
    summary: "Estimates turbofan remaining useful life from simulated sensor data and uses those predictions to schedule maintenance.",
    stack: ["Python", "Streamlit", "XGBoost", "SHAP", "Genetic algorithms"],
    teammates: ["Taha Sohail", "Muhammad Shaheer"],
    screenshots: [
      {
        src: "/project-media/fleetpulse-ai/engine-explorer.png",
        alt: "FleetPulse Engine Explorer with a 3D turbofan cutaway and a simulated sensor telemetry replay.",
        caption: "Engine Explorer replays simulated telemetry alongside a 3D turbofan cutaway.",
      },
      {
        src: "/project-media/fleetpulse-ai/maintenance-planner.png",
        alt: "FleetPulse Maintenance Planner displaying a demo job schedule across a 3D timeline.",
        caption: "Maintenance Planner compares Earliest Due Date and the genetic algorithm on the same jobs.",
      },
    ],
    diagramLabel: "FleetPulse workflow showing a 30-cycle telemetry window and 96 extracted features feeding a remaining useful life estimate.",
    context: "NASA’s C-MAPSS benchmark contains simulated turbofan run-to-failure trajectories. FleetPulse uses those trajectories to estimate how many cycles an engine has left and to test scheduling policies before maintenance deadlines.",
    contribution: [
      "Led data validation, feature engineering, model artifact infrastructure, and inference architecture.",
      "Built an engine-disjoint pipeline using past-only 30-cycle windows. The latest reading, mean, standard deviation, and slope across 24 channels yield 96 features.",
      "Extended XGBoost inference across FD001–FD004 using operating-condition assignment and condition-specific sensor normalization. Added schema and model-artifact integrity checks.",
    ],
    decision: "Split by engine and use only past readings so the benchmark reflects prediction on unseen engines. SHAP shows which features influence a prediction. A separate scheduling simulation compares a genetic algorithm with Earliest Due Date.",
    result: "On held-out FD001 engines, the MLP achieved 18.16 cycles MAE and XGBoost achieved 24.17 cycles RMSE. Across 90 paired scheduling simulations, the genetic algorithm reduced weighted tardiness in 30 and tied Earliest Due Date in 60.",
  },
  {
    slug: "sabaq-ai",
    name: "Sabaq AI",
    area: "Curriculum-grounded AI tutoring",
    summary: "A study companion for Pakistani students that answers textbook questions with checkable sources and turns course material into practice.",
    stack: ["Next.js", "TypeScript", "Supabase", "pgvector", "Gemini", "RAG"],
    teammates: ["Taha Sohail", "Muhammad Shaheer"],
    diagramLabel: "Sabaq AI tutoring workflow from curriculum material through hybrid retrieval to a cited answer or a request for stronger evidence.",
    context: "For Pakistani board students, an answer has to fit the textbook and syllabus they are assessed on. Sabaq AI brings textbook chapters and past papers into a single study flow with grounded Q&A, quizzes, and progress tracking.",
    contribution: [
      "Contributed to the grounded Doubts workflow, including recovery when the primary generation provider returns a transient failure.",
      "Added a bounded provider fallback and a sources-only view when both answer providers fail and suitable passages are available.",
      "Audited Class 9 question handling and source-PDF behavior to check how students reach and verify textbook evidence.",
    ],
    decision: "Filter retrieval by curriculum context and combine full-text hints with vector search. Validate citations against stored source passages so a student can inspect the evidence. When support is too weak, the tutor can explain the gap or surface relevant source material.",
    result: "The team reached the final round of the Alkhidmat Bano Qabil AI Hackathon and presented the project to judges and industry professionals.",
  },
  {
    slug: "bogo",
    name: "BOGO",
    area: "Desktop transit navigation",
    dates: "Feb – May 2025",
    summary: "A bus navigation app that helps new commuters find routes and stops, with separate workflows for administrators and drivers.",
    stack: ["Java", "JavaFX", "JDBC", "SQL Server"],
    repo: "https://github.com/Abdullah-SE-bit/BOGO-v-2.0",
    diagramLabel: "Conceptual bus network with six stops and a highlighted route. This is a route schematic.",
    context: "The project explored how commuters could find bus stops and connections when a digital route guide was unavailable. It also gave drivers and administrators their own operational tools.",
    contribution: [
      "Built map construction and pathfinding modules to resolve routes and stops across the transport network.",
      "Applied GRASP and GoF patterns across UI, controller, service, domain, and repository layers.",
      "Designed administrator workflows for stops, routes, and drivers, plus a driver portal for daily routes and issue reports.",
    ],
    decision: "Routing, interface logic, and SQL access live in distinct layers. The separation makes it easier to change how a route is computed or stored while keeping the controller’s responsibilities narrow. It adds interfaces between layers that have to stay aligned.",
    result: "BOGO brings route discovery and two role-specific workflows into one JavaFX desktop application. The source repository provides the implementation.",
  },
  {
    slug: "idea-validator",
    name: "Idea Validator",
    area: "Multi-agent decision support",
    summary: "A system design for discovering ideas that fit a builder’s skills and resources, then evaluating them against public evidence.",
    stack: ["Multi-agent workflows", "RAG", "PostgreSQL", "Redis", "Docker", "Kubernetes"],
    designCase: true,
    diagramLabel: "Idea Validator decision flow connecting retrieved evidence and agent scores to a rule-based verdict and sensitivity checks.",
    context: "An idea that fits a well-resourced team may be too large for a solo builder. The design uses each builder’s skills, available hours, team size, compute, and goals to put ideas in context.",
    contribution: [
      "Discover retrieves public evidence about trends and unmet needs, proposes ideas, and uses a skeptic and critic to challenge weak suggestions.",
      "Validate evaluates demand, competition, differentiation, feasibility, risk, and learning value. Evidence IDs connect the scores to their supporting claims.",
      "The verdict card explains the decision, shows what could change it, and supports comparing idea versions. The operations design includes run traces, budget approvals, and a container-based delivery pipeline.",
    ],
    decision: "Agents retrieve evidence and propose scores. A deterministic engine applies feasibility, risk, and duplicate-product gates, then weighs the six dimensions and checks how stable the result is as weights change.",
    result: "The proposed workflow returns Go, Pivot, No-Go, or Insufficient Evidence with supporting sources and concrete next steps. The sensitivity check shows when a recommendation is borderline.",
  },
  {
    slug: "cat-connect",
    name: "CatConnect",
    area: "Shelter operations & dashboards",
    summary: "A dashboard-based platform that helps cat shelters manage intake, medical care, adoptions, fostering, and daily operations.",
    stack: ["React", "Django REST Framework", "PostgreSQL", "Celery", "Redis", "Leaflet"],
    diagramLabel: "CatConnect dashboard schematic showing shelter intake, medical care, adoption, and foster workflows.",
    context: "Shelter staff, vets, and volunteers need a shared view of a cat’s records and care. CatConnect brings intake, medical histories, appointments, adoption, and fostering together with donations, lost-and-found reports, and operational analytics.",
    contribution: [
      "Worked on the vet onboarding and admin review flow, including approval, rejection, and re-review.",
      "Refined cat registration, donation forms, and submission feedback in the React interface.",
      "Connected the shelter workflows to a Django REST backend that stores records, handles role-based access, and supports scheduled work.",
    ],
    decision: "Keep the daily dashboard focused on current shelter activity and connect it to the same records used by intake, vet, and adoption workflows. Celery and Redis handle scheduled reminders and other background tasks.",
    result: "Shelter teams can move from an operational overview into individual records and workflow pages, including intake, adoption applications, foster placements, and volunteer assignments.",
  },
  {
    slug: "flake",
    name: "Flake",
    area: "Full-stack university portal",
    dates: "Sep – Dec 2024",
    summary: "A Flask portal that connects attendance, grades, course registration, timetables, and internal messaging.",
    stack: ["Python", "Flask", "SQLite", "JavaScript"],
    repo: "https://github.com/Abdullah-SE-bit/Flake",
    diagramLabel: "System diagram showing Student, Teacher, and Admin roles connecting to a shared portal.",
    context: "Flake brings several university activities into one authenticated web platform. It supports student, teacher, and administrator workflows and gives teaching assistants access to internal communication.",
    contribution: [
      "Implemented session authentication and distinct permissions for student, teacher, and administrator roles.",
      "Built an internal mail workflow for students, teaching assistants, teachers, and administrators.",
      "Automated course enrolment by semester and connected it to the university portal.",
    ],
    decision: "A shared sign-in flow supports distinct feature sets. Role checks govern access to each workflow, so course and classroom information can live in one portal with readable permission boundaries.",
    result: "The portal brings academic records, scheduling, registration, and messaging together. Its Python, Flask, and SQLite implementation is available in the source repository.",
  },
];
