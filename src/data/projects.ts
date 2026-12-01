import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    id: "pos-system",
    title: "Sistema de Punto de Venta",
    subtitle: "Plataforma de gestión comercial",
    description:
      "Sistema de punto de venta con inventario, historial de ventas, cuentas por cobrar y estadísticas, que incluye activación de licencias por suscripción.",
    period: "Mayo — Octubre 2026",
    organization: "GDG – Desarrollo y Gestión",
    role: "Fundador y Desarrollador Full Stack",
    category: "Full Stack",
    featured: true,
    technologies: ["JavaScript", "React", "Node.js", "SQLite"],
    features: [
      "Módulos de inventario, historial de ventas, cuentas por cobrar y estadísticas.",
      "Lectura de código de barras, impresión de tickets y respaldo de datos.",
      "Inicio de sesión con control de acceso por roles de usuario.",
      "Activación de licencias por suscripción, con vigencia definida.",
    ],
    contribution:
      "Lo desarrollé de forma independiente como emprendimiento propio, de la idea al producto.",
  },
  {
    id: "water-management",
    title: "Sistema de Gestión de Agua Potable",
    subtitle: "Plataforma administrativa en producción",
    description:
      "Sistema web con almacenamiento en la nube para administrar a los usuarios del Comité de Agua Potable San Gabriel, con una interfaz pensada para personas sin experiencia técnica.",
    period: "Mayo — Agosto 2024",
    organization: "Comité de Agua Potable San Gabriel",
    role: "Desarrollador Full Stack",
    category: "Full Stack",
    featured: false,
    technologies: ["Angular 17", "Firebase"],
    features: [
      "Gestión de usuarios: alta, consulta, edición y baja.",
      "Almacenamiento de información en la nube.",
      "Registro de asistencia a juntas del comité.",
      "Módulo de cobro del servicio de agua.",
    ],
    contribution:
      "Estadía profesional, proyecto individual: lo construí de principio a fin y lo desplegué en producción.",
  },
  {
    id: "xibermex",
    title: "Sitio Corporativo y Rediseño Móvil",
    subtitle: "Presencia digital e interfaces móviles",
    description:
      "Sitio web corporativo para una empresa sin presencia digital, publicado en hosting, y rediseño de la interfaz de su aplicación móvil.",
    period: "Enero — Abril 2026",
    organization: "Xibermex Robotics and Systems de México",
    role: "Desarrollador Front-end",
    category: "Web",
    featured: false,
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Hostinger",
      "Flutter",
      "Firebase",
    ],
    features: [
      "Sitio corporativo publicado en hosting.",
      "Módulos personalizados para presentar los proyectos de la empresa.",
      "Rediseño de la app móvil con mayor consistencia visual en cada pantalla.",
    ],
    contribution:
      "Estadía profesional en un equipo de 2 desarrolladores, a cargo de las interfaces web y del rediseño móvil.",
    demo: "https://xiber-mex.vercel.app/",
  },
  {
    id: "minsait",
    title: "Plataforma de Reclutamiento para RR. HH.",
    subtitle: "Proyecto integrador con Minsait by Indra",
    description:
      "Plataforma para gestionar perfiles de vacantes y evaluar currículums de candidatos, desarrollada con un equipo de 5 personas.",
    period: "Enero — Abril 2024",
    organization: "Minsait by Indra · Proyecto académico",
    role: "Product Owner",
    category: "Software",
    featured: false,
    technologies: ["Angular", "Spring Boot", "Bootstrap"],
    features: [
      "Gestión de perfiles de vacantes.",
      "Módulo de evaluación curricular de candidatos.",
      "Requerimientos e historias de usuario con backlog priorizado en Scrum y Trello.",
    ],
    contribution:
      "Como Product Owner definí requerimientos, redacté historias de usuario y construí avances funcionales de ambos módulos.",
  },
  {
    id: "schedule-generator",
    title: "Generador de Horarios Universitarios",
    subtitle: "Plataforma web con roles",
    description:
      "Plataforma con roles de administrador, docente y estudiante donde cada estudiante arma su horario arrastrando y soltando materias.",
    period: "Proyecto académico",
    organization: "Universidad Tecnológica del Norte de Guanajuato",
    role: "Desarrollador · Equipo de 3",
    category: "Web",
    featured: false,
    technologies: ["React", "Amazon S3"],
    features: [
      "Arrastrar y soltar materias para armar el horario.",
      "Restricciones de horas libres y horas máximas por materia.",
      "Ordenamiento aleatorio con esos parámetros.",
    ],
    contribution:
      "Implementé las restricciones de horario y el ordenamiento aleatorio dentro de un equipo de 3.",
  },
  {
    id: "pos-ml",
    title: "POS-ML: Punto de Venta con Machine Learning",
    subtitle: "Prototipo experimental",
    description:
      "Prototipo de punto de venta pensado para generar recomendaciones, ofertas y paquetes de productos a partir del historial de ventas.",
    period: "Proyecto académico",
    organization: "Universidad Tecnológica del Norte de Guanajuato",
    role: "Desarrollador · Equipo de 3 (desarrollador, líder y QA)",
    category: "Software",
    featured: false,
    technologies: ["Python", "Flask", "PostgreSQL"],
    features: [
      "Recomendaciones, ofertas y paquetes a partir del historial de ventas.",
      "Módulo de machine learning en fase experimental.",
    ],
    contribution:
      "Participé como desarrollador en un equipo de 3 junto a un líder y QA.",
  },
];
