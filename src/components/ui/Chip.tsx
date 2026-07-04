import type { ReactNode } from "react";

export default function Chip({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center font-mono text-[11px] tracking-wide text-ink-muted border border-line bg-bg-elevated rounded px-2 py-1 transition-colors hover:text-accent hover:border-accent/40 ${className}`}
    >
      {children}
    </span>
  );
}
