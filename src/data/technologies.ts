export interface Technology {
  name: string;
  level?: string;
}

export interface TechnologyCategory {
  id: string;
  title: string;
  description: string;
  technologies: Technology[];
}

const ADV = "Avanzado";

export const technologyCategories: TechnologyCategory[] = [
  {
    id: "frontend",
    title: "Front-end",
    description: "Interfaces web claras, accesibles y responsivas.",
    technologies: [
      { name: "Angular", level: ADV },
      { name: "React" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "HTML5", level: ADV },
      { name: "CSS3", level: ADV },
      { name: "Tailwind CSS" },
      { name: "Bootstrap" },
    ],
  },
  {
    id: "backend",
    title: "Back-end",
    description: "Servicios y lógica de negocio para aplicaciones web.",
    technologies: [
      { name: "Node.js" },
      { name: "Spring Boot" },
      { name: "Java" },
      { name: "Python" },
      { name: "Flask" },
    ],
  },
  {
    id: "databases",
    title: "Bases de datos",
    description: "Modelado y almacenamiento SQL y NoSQL.",
    technologies: [
      { name: "SQL Server", level: ADV },
      { name: "Firebase", level: ADV },
      { name: "PostgreSQL" },
      { name: "SQLite" },
      { name: "MongoDB" },
    ],
  },
  {
    id: "mobile",
    title: "Móvil",
    description: "Aplicaciones multiplataforma y nativas Android.",
    technologies: [
      { name: "Flutter (Dart)" },
      { name: "Kotlin" },
      { name: "Android Studio" },
    ],
  },
  {
    id: "tools",
    title: "Herramientas",
    description: "Control de versiones, entrega y trabajo en equipo.",
    technologies: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "Linux" },
      { name: "Trello" },
      { name: "Scrum" },
      { name: "Hostinger" },
    ],
  },
  {
    id: "ai",
    title: "IA y datos",
    description: "Automatización y análisis para acelerar el desarrollo.",
    technologies: [
      { name: "n8n" },
      { name: "Power BI" },
      { name: "Claude Code" },
    ],
  },
];
