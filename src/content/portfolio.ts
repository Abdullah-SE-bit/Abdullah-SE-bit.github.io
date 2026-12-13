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
    "I’m a software engineering student in Islamabad. I build backend and full-stack projects with Java, Python, Flask, and SQL, and enjoy working on the algorithms and data models behind the interface.",
  aspirations:
    "I’m looking for a backend internship where I can learn from experienced engineers and contribute to software people use. I want to deepen my experience with maintainable services, databases, and production engineering practices.",
};

export const education = {
  degree: "BS Software Engineering",
  semester: "Fifth semester",
  dates: "Aug 2023 – May 2027 (expected)",
  coursework: [
    "Object-oriented programming",
    "Data structures & algorithms",
    "Database management systems",
    "Operating systems",
    "Software design & architecture",
  ],
};

export const skills = [
  { label: "Languages", items: ["Java", "Python", "C", "C++", "C#", "JavaScript", "HTML & CSS"] },
  { label: "Frameworks", items: ["Flask", "JavaFX", "SFML", ".NET"] },
  { label: "Databases", items: ["SQL Server", "SQLite", "MySQL"] },
  { label: "Tools", items: ["Git", "GitHub", "IntelliJ IDEA", "VS Code", "Visual Studio"] },
];

export const opportunities = [
  {
    title: "Backend development",
    description: "Database-backed workflows, session authentication, and role-based access with Python, Flask, and SQL.",
    project: "flake",
  },
  {
    title: "Desktop applications",
    description: "Java interfaces with separate application and data layers for tools that need clear, structured workflows.",
    project: "bogo",
  },
  {
    title: "Routing & simulation",
    description: "Graph-based routing, pathfinding, and interactive C++ simulations.",
    project: "ocean-route-navigation",
  },
];

type Project = {
  slug: "bogo" | "ocean-route-navigation" | "flake";
  name: string;
  area: string;
  dates: string;
  summary: string;
  stack: string[];
  repo: string;
  diagramLabel: string;
  context: string;
  contribution: string[];
  decision: string;
  result: string;
};

export const projects: Project[] = [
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
    slug: "ocean-route-navigation",
    name: "Ocean Route Navigation",
    area: "Pathfinding & simulation",
    dates: "Nov – Dec 2024",
    summary: "A C++ maritime simulator that computes routes between real ports and animates voyages on an SFML map.",
    stack: ["C++", "SFML", "BFS", "Dijkstra", "A*"],
    repo: "https://github.com/Abdullah-SE-bit/Ocean-Route-Navigation",
    diagramLabel: "Conceptual maritime network showing a route between four port nodes. This is a route schematic.",
    context: "The project combines graph algorithms with a visual simulation. It loads port and route records from files and displays the resulting network on a world map.",
    contribution: [
      "Modeled routes between ports as a weighted graph using cost and distance data.",
      "Implemented BFS, Dijkstra, and A* for exploring and finding paths through the network.",
      "Used queues for docking and linked lists for multi-port voyages, then animated ship movement in SFML.",
    ],
    decision: "The weighted graph represents the navigation problem, while queues and linked lists represent the separate simulation workflows. That leaves the routing algorithms focused on evaluating network paths and gives docking its own ordered state.",
    result: "The application turns a computed route into a visible voyage and models what happens when a ship reaches a port.",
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
