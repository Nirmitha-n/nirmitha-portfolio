type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  const parts = title.split(' ');
  const highlighted = parts[parts.length - 1];
  const rest = parts.slice(0, -1).join(' ');

  return (
    <div className="mb-8 max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
        {rest ? <span>{rest} </span> : null}
        <span className="text-orange-500">{highlighted}</span>
      </h2>
      {description ? <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p> : null}
    </div>
  );
}
