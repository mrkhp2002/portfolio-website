interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  italicWord?: string;
  subtitle?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  italicWord,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs tracking-widest text-amber-warm font-medium">
          {index}
        </span>
        <span className="h-px w-8 bg-hairline" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          {eyebrow}
        </span>
      </div>
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-hairline pb-6">
        <h2 className="font-serif text-4xl sm:text-5xl text-ink leading-[1.08] tracking-tight">
          {title}{' '}
          {italicWord && (
            <span className="italic text-navy">{italicWord}</span>
          )}
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-base text-ink-secondary max-w-md leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
