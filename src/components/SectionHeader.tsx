import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
}

const SectionHeader = ({ eyebrow, title, subtitle, href = "#", linkLabel = "Ver más" }: SectionHeaderProps) => (
  <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-primary">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-black sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-2 max-w-2xl text-muted-foreground">{subtitle}</p>}
    </div>
    <a
      href={href}
      className="group inline-flex shrink-0 items-center gap-2 font-bold text-secondary transition-colors hover:text-primary"
    >
      {linkLabel}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  </div>
);

export default SectionHeader;
