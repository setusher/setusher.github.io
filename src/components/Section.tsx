import type { ReactNode } from "react";

type Props = {
  id: string;
  labelledBy: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, labelledBy, children, className = "" }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`section-pad border-t border-line ${className}`}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}
