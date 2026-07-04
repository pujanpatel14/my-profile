import Reveal from "./Reveal";

type SectionHeadingProps = {
  exhibit: string; // e.g. "A"
  title: string;
  description?: string;
};

/**
 * Every major section is framed as an "Exhibit" in the case file —
 * a structural device that mirrors how findings are labelled in a
 * real security report, rather than a decorative 01/02/03 counter.
 */
export default function SectionHeading({ exhibit, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 mb-4">
        <span className="font-mono text-xs tracking-[0.2em] text-accent border border-accent/30 bg-accent/10 rounded px-2 py-1">
          EXHIBIT {exhibit}
        </span>
        <span className="h-px flex-1 max-w-[64px] bg-line" />
      </div>
      <h2 className="font-display font-bold text-3xl md:text-4xl text-ink text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-3 max-w-2xl text-ink-muted text-[15px] leading-relaxed">
          {description}
        </p>
      )}
    </Reveal>
  );
}
