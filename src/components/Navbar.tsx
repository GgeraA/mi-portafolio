
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Tecnologías", href: "#tecnologias" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Educación", href: "#educacion" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);
  const [active, setActive] = useState("#inicio");

  useEffect(() => {
    const header = document.getElementById("site-header");

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      header?.style.setProperty(
        "--progress",
        String(max > 0 ? Math.min(window.scrollY / max, 1) : 0),
      );
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    navigation.forEach((item) => {
      const el = document.querySelector(item.href);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      id="site-header"
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0A0C0F]/75 backdrop-blur-xl backdrop-saturate-150"
    >
      <span aria-hidden="true" className="scroll-progress" />
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
        aria-label="Navegación principal"


      >
        {/* Identidad */}
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-[100] rounded-lg bg-violet-600 px-4 py-3 font-semibold text-white focus:not-sr-only"
        >
          Saltar al contenido principal
        </a>

        <a
          href="#inicio"
          onClick={closeMenu}
          className="group flex items-center gap-1 text-xl font-semibold tracking-tight"
        >
          <span className="text-white">GH</span>
          <span className="text-violet-400">.</span>
          <span className="font-medium text-zinc-300 transition group-hover:text-white">
            dev
          </span>
        </a>

        {/* Menú de escritorio */}
        <div className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "true" : undefined}
              className={`link-draw text-sm font-medium transition-colors hover:text-white ${
                active === item.href ? "text-white" : "text-zinc-400"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Contacto de escritorio */}
        <a
          href="#contacto"
          className="hidden items-center gap-2 rounded-lg border border-violet-500/30 px-4 py-2.5 text-sm font-medium text-violet-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-500/10 lg:inline-flex"
        >
          Contacto
          <ArrowUpRight size={16} />
        </a>

        {/* Control móvil */}
        <button
          type="button"
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((previous) => !previous)}
          className="rounded-lg border border-white/10 p-2 text-zinc-200 transition hover:bg-white/10 lg:hidden"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Menú móvil */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-[#0A0C0F] px-6 py-6 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-5">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="text-sm font-medium text-zinc-300 transition hover:text-violet-400"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#contacto"
              onClick={closeMenu}
              className="flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-medium text-violet-300"
            >
              Contacto
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}