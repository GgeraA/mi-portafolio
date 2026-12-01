
interface SectionHeadingProps {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  number,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-3xl lg:mb-16">
      <p className="mb-5 flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-violet-400">
        <span>{number}</span>
        <span aria-hidden="true" className="h-px w-10 bg-violet-400/50" />
        <span>{eyebrow}</span>
      </p>

      <h2 className="text-3xl font-semibold text-zinc-100 sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
          {description}
        </p>
      )}
    </div>
  );
}