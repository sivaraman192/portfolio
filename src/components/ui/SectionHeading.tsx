interface SectionHeadingProps {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  titleLead,
  titleAccent,
  subtitle,
  className = 'mb-8 lg:mb-10',
}: SectionHeadingProps) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div>
        <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#e0002a]">
          <span className="h-2 w-2 rounded-full bg-[#c40024]" />
          {eyebrow}
        </div>
        <h2 className="font-oswald text-3xl font-bold uppercase tracking-tight text-[#f5f5f5] sm:text-4xl lg:text-5xl">
          {titleLead}{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: 'linear-gradient(135deg, #f5f5f5 0%, #e0002a 55%, #c40024 100%)',
            }}
          >
            {titleAccent}
          </span>
        </h2>
      </div>
      {subtitle && (
        <p className="max-w-md font-mono text-[11px] uppercase tracking-wider text-zinc-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
