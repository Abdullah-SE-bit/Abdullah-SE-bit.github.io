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
    summary: "Runs nine legacy engines in offline Docker containers: OpenBUGS, PyMC 2, Caffe, Theano, Chainer, QIIME 1, TopHat2, Cufflinks, and NiftyNet.",
    stack: ["Node.js", "JavaScript", "Docker", "RAG"],
    repo: "https://github.com/Artfever/ReproLab",
    demo: "https://youtu.be/qqIIOOYmX3k",
    diagramLabel: "ReproLab workflow showing inputs entering a local Docker runner, which produces logs, output files with SHA-256 checksums, and a run manifest.",
    context: "Research can be hard to reproduce when old engines depend on retired Python stacks or 32-bit libraries. ReproLab helps researchers rerun analyses on their own machines with the software that originally produced the results.",
    contributionHeading: "How it works",
    contribution: [
      "Uses offline, resource-limited Docker workers. The first engine accepts model and data files, and the other eight provide built-in cases.",
      "Exports rerun manifests with container image and engine versions, run parameters, logs, output files, and SHA-256 checksums for independent verification.",
      "Uses RAG in an optional documentation assistant that explains engine options and logs with citations to retrieved passages.",
    ],
    decision: "Run the original binaries behind a common local interface and save enough information to audit or repeat each run. The results page reports execution state separately from comparisons against reference outputs.",
    result: "The Coin demo produced a posterior mean of 0.66862 against a reference value of 0.6667, within the preset tolerance of 0.01. ReproLab was submitted to the Kiroween 2026 Resurrection category.",
  },
  {
    slug: "fleetpulse-ai",
    name: "FleetPulse AI",
    area: "Predictive maintenance & optimization",
    summary: "Extracts 96 features from past-only, 30-cycle NASA C-MAPSS windows for turbofan remaining useful life prediction and genetic maintenance scheduling.",
    stack: ["Python", "Streamlit", "XGBoost", "SHAP", "Genetic algorithms"],
    repo: "https://github.com/Artfever/FleetpulseAI",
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
      "Extended XGBoost inference across FD001–FD004 using operating-condition assignment and condition-specific sensor normalization. Added schema validation and model-artifact checksum verification.",
    ],
    decision: "Split by engine and use only past readings so the benchmark reflects prediction on unseen engines. SHAP shows which features influence a prediction. A separate scheduling simulation compares a genetic algorithm with Earliest Due Date.",
    result: "On held-out FD001 engines, the MLP achieved 18.16 cycles MAE and XGBoost achieved 24.17 cycles RMSE. Across 90 paired scheduling simulations, the genetic algorithm reduced weighted tardiness in 30 and tied Earliest Due Date in 60.",
  },
  {
    slug: "sabaq-ai",
    name: "Sabaq AI",
    area: "Curriculum-grounded AI tutoring",
    summary: "RAG tutor for Pakistani board students with curriculum-filtered full-text and pgvector retrieval, confidence gating, and verified textbook page citations.",
    stack: ["Next.js", "TypeScript", "Supabase", "pgvector", "Gemini", "RAG"],
    repo: "https://github.com/Abdullah-SE-bit/SabaqAI",
    teammates: ["Taha Sohail", "Muhammad Shaheer"],
    diagramLabel: "Sabaq AI tutoring workflow from curriculum material through hybrid retrieval to a cited answer or a request for stronger evidence.",
    context: "For Pakistani board students, an answer has to fit the textbook and syllabus they are assessed on. Sabaq AI brings textbook chapters and past papers into a single study flow with grounded Q&A, quizzes, and progress tracking.",
    contribution: [
      "Contributed to the grounded Doubts workflow, including recovery when the primary generation provider returns a transient failure.",
      "Added bounded LLM provider failover and a sources-only response when both generation providers fail and relevant passages are available.",
      "Audited Class 9 question handling and source-PDF behavior to check how students reach and verify textbook evidence.",
    ],
    decision: "Filter retrieval by board, grade, and subject, then combine full-text hints with pgvector search. A confidence gate checks the retrieved passages before generation, and the server validates page citations against the retrieved sources.",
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
    summary: "Multi-agent RAG scores startup ideas against public evidence. A Qwen2.5 scorer fine-tuned with 4-bit QLoRA runs on Kubernetes with hosted fallback.",
    stack: ["Multi-agent workflows", "RAG", "Qdrant", "QLoRA", "Kubernetes", "llama.cpp"],
    repo: "https://github.com/Abdullah-SE-bit/SCD_Proj",
    contributionHeading: "Architecture and implementation",
    diagramLabel: "Idea Validator decision flow connecting retrieved evidence and agent scores to a rule-based verdict and sensitivity checks.",
    context: "An idea that fits a well-resourced team may be too large for a solo builder. The system uses each builder’s skills, available hours, team size, compute, and goals to put ideas in context.",
    contribution: [
      "The Discover workflow uses Qdrant vector retrieval over public evidence about trends and unmet needs. It proposes startup ideas and uses a skeptic and critic to challenge weak suggestions.",
      "The Validate workflow scores demand, competition, differentiation, feasibility, risk, and learning value. Evidence IDs link each score to its supporting sources.",
      "The team fine-tuned a Qwen2.5-1.5B-Instruct scorer with 4-bit QLoRA, PEFT, and TRL. The quantized GGUF weights run with llama.cpp on Kubernetes, with a hosted LLM fallback.",
    ],
    decision: "Agents retrieve evidence and propose scores. A deterministic engine applies feasibility, risk, and duplicate-product gates, then runs a sensitivity analysis to see whether changing the rubric weights flips the verdict.",
    result: "The workflow returns Go, Pivot, No-Go, or Insufficient Evidence with supporting sources and next steps. The verdict card also supports what-if checks and comparisons between idea versions.",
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
