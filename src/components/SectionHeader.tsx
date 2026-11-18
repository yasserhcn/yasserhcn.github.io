import type { ReactNode } from 'react';

interface SectionHeaderProps {
  id: string;
  index: string;
  title: string;
  note?: string;
  description?: ReactNode;
  className?: string;
}

export function SectionHeader({
  id,
  index,
  title,
  note,
  description,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`border-t border-line pt-4 ${className}`}>
      <div className="flex items-baseline gap-4">
        <span className="shrink-0 font-mono text-[11px] tracking-[0.12em] text-accent">{index}</span>
        <h2
          id={`${id}-title`}
          data-section-title
          tabIndex={-1}
          className="text-[clamp(2rem,4vw,2.75rem)] font-medium leading-tight tracking-[-0.02em] text-ink"
        >
          {title}
        </h2>
        {note ? (
          <span className="ml-auto hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-faint md:block">
            {note}
          </span>
        ) : null}
      </div>
      {description ? (
        <div className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-muted">{description}</div>
      ) : null}
    </div>
  );
}
