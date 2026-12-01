import type { Experience } from "../types/experience";

export const experiences: Experience[] = [
  {
    id: "pos-system",
    company: "GDG – Desarrollo y Gestión",
    role: "Fundador y Desarrollador Full Stack",
    period: "Mayo — Octubre 2026",
    startDate: "2026-05",
    endDate: "2026-10",
    type: "Emprendimiento",
    summary:
      "Emprendimiento propio de desarrollo de software. Sistema de punto de venta con inventario, historial de ventas, cuentas por cobrar y estadísticas.",
    responsibilities: [
      "Desarrollé de forma independiente un sistema de punto de venta con módulos de inventario, historial de ventas, cuentas por cobrar y estadísticas.",
      "Implementé lectura de código de barras, impresión de tickets y respaldo de datos.",
      "Diseñé un inicio de sesión con control de acceso por roles de usuario.",
      "Integré activación de licencias por suscripción, con vigencia definida.",
    ],
    technologies: ["JavaScript", "React", "Node.js", "SQLite"],
    relatedProjectId: "pos-system",
  },
  {
    id: "xibermex",
    company: "Xibermex Robotics and Systems de México",
    role: "Desarrollador Front-end",
    period: "Enero — Abril 2026",
    startDate: "2026-01",
    endDate: "2026-04",
    type: "Profesional",
    summary:
      "Estadía profesional en un equipo de 2 desarrolladores: sitio web corporativo y rediseño de la interfaz de la app móvil.",
    responsibilities: [
      "Desarrollé el sitio web corporativo de la empresa, que no contaba con presencia digital, y lo publiqué en hosting.",
      "Creé módulos personalizados para presentar los proyectos desarrollados por la empresa.",
      "Rediseñé la interfaz de la aplicación móvil, mejorando la apariencia visual y la consistencia de cada pantalla.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "CSS",
      "Hostinger",
      "Flutter",
      "Dart",
      "Firebase",
    ],
    relatedProjectId: "xibermex",
  },
  {
    id: "water-committee",
    company: "Comité de Agua Potable San Gabriel",
    role: "Desarrollador Full Stack",
    period: "Mayo — Agosto 2024",
    startDate: "2024-05",
    endDate: "2024-08",
    type: "Profesional",
    summary:
      "Estadía profesional, proyecto individual: sistema web con almacenamiento en la nube, desplegado en producción.",
    responsibilities: [
      "Desarrollé de principio a fin un sistema web con almacenamiento en la nube para administrar a los usuarios del comité (alta, consulta, edición y baja).",
      "Integré módulos de registro de asistencia a juntas y de cobro del servicio de agua.",
      "Desplegué el sistema en producción con una interfaz sencilla para usuarios sin experiencia técnica.",
    ],
    technologies: ["Angular 17", "Firebase"],
    relatedProjectId: "water-management",
  },
];
