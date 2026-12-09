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
    <div className="mb-12 md:mb-14">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-soft border border-navy/15 mb-4">
        <span className="font-mono text-[11px] font-semibold text-navy">
          {index}
        </span>
        <span className="w-1 h-1 rounded-full bg-navy/40" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-navy font-medium">
          {eyebrow}
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-hairline pb-6">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-ink leading-[1.1] tracking-[-0.03em]">
          {title}{' '}
          {italicWord && (
            <span className="tech-gradient-text">{italicWord}</span>
          )}
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-[15px] text-ink-secondary max-w-md leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
