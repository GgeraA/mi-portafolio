
import SectionHeading from "../components/SectionHeading";
import TechCard from "../components/TechCard";

import { technologyCategories } from "../data/technologies";

export default function TechStack() {
  return (
    <section
      id="tecnologias"
      className="relative border-t border-white/5 bg-[#0D1014] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          number="02"
          eyebrow="Tecnologías"
          title="Herramientas con las que construyo."
          description="Lo que uso en estadías profesionales y proyectos propios, de la interfaz a la base de datos."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {technologyCategories.map((category) => (
            <TechCard
              key={category.id}
              category={category}
            />
          ))}
        </div>

        <p className="mt-10 flex max-w-3xl items-center gap-3 text-sm leading-7 text-zinc-400">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
          />
          Dominio avanzado: Angular, HTML5, CSS3, SQL Server y Firebase.
        </p>
      </div>
    </section>
  );
}