
import {
  ArrowUpRight,
  GraduationCap,
  Code2,
  Layers3,
  Database,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading";
import { educationRecords } from "../data/education";
import { profile } from "../data/profile";

const specialties = [
  {
    icon: Code2,
    title: "Front-end y full stack",
    description: "Angular, React y Node.js en producción.",
  },
  {
    icon: Layers3,
    title: "Móvil",
    description: "Apps con Flutter y rediseño de interfaces.",
  },
  {
    icon: Database,
    title: "Datos, IA y Scrum",
    description: "SQL y NoSQL, n8n, Power BI y rol de Product Owner.",
  },
];

export default function About() {
  return (
    <section
      id="sobre-mi"
      className="relative border-t border-white/5 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          number="01"
          eyebrow="Sobre mí"
          title="Más allá del código."
          description="Ingeniería, estadías profesionales y proyectos propios, con foco en código limpio y usable."
        />

        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">

          {/* Columna izquierda */}
          <div>
            <h3 className="mb-6 text-xl font-semibold text-zinc-100">
              Desarrollo con propósito.
            </h3>

            <div className="max-w-[65ch] space-y-5 text-base leading-8 text-zinc-400">
              {profile.summary.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {specialties.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/10 bg-[#12161B] p-5 transition duration-300 hover:border-violet-500/40"
                  >
                    <Icon
                      size={23}
                      className="mb-4 text-violet-400"
                    />

                    <h4 className="text-sm font-semibold text-zinc-100">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-xs leading-6 text-zinc-500">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <a
              href="#proyectos"
              className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-violet-400 transition hover:text-violet-300"
            >
              Conoce mis proyectos
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Columna derecha */}
          <div className="rounded-2xl border border-white/10 bg-[#12161B] p-6 sm:p-8">
            <div className="mb-8 flex items-center gap-3">
              <div className="rounded-lg bg-violet-500/10 p-3">
                <GraduationCap
                  size={22}
                  className="text-violet-400"
                />
              </div>

              <div>
                <h3 className="font-semibold text-zinc-100">
                  Formación académica
                </h3>
                <p className="text-xs text-zinc-500">
                  Mi trayectoria educativa
                </p>
              </div>
            </div>

            <div className="relative ml-2 border-l border-violet-500/25 pl-7">
              {educationRecords.map((item, index) => (
                <div
                  key={item.degree}
                  className={
                    index === educationRecords.length - 1
                      ? "relative"
                      : "relative pb-9"
                  }
                >
                  <span className="absolute -left-[34px] top-1 h-3 w-3 rounded-full border-[3px] border-[#12161B] bg-violet-400" />

                  <p className="mb-2 text-xs font-semibold tracking-wide text-violet-400">
                    {item.startYear} — {item.endYear}
                  </p>

                  <h4 className="text-sm font-semibold leading-6 text-zinc-100">
                    {item.degree}
                  </h4>

                  <p className="mt-2 text-sm leading-6 text-zinc-500">
                    {item.institution}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 border-t border-white/10 pt-6">
              <p className="text-sm leading-7 text-zinc-400">
                Formación complementaria en desarrollo con IA,
                metodologías ágiles, Linux y ciberseguridad.
              </p>

              <dl className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-400">
                    Idiomas
                  </dt>
                  {profile.languages.map((language) => (
                    <dd key={language.name} className="mt-2 text-sm text-zinc-300">
                      {language.name}
                      <span className="text-zinc-500"> · {language.level}</span>
                    </dd>
                  ))}
                </div>

                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-violet-400">
                    Habilidades blandas
                  </dt>
                  {profile.softSkills.map((skill) => (
                    <dd key={skill} className="mt-2 text-sm text-zinc-300">
                      {skill}
                    </dd>
                  ))}
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}