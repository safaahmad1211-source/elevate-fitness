interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  center?: boolean;
}

export default function SectionHeader({ badge, title, description, center = true }: SectionHeaderProps) {
  return (
    <div className={`mb-14 ${center ? "text-center" : ""}`}>
      {badge && (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 text-2xs font-semibold uppercase tracking-widest rounded-full bg-primary/8 text-primary border border-primary/10 mb-5">
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold font-display leading-tight">{title}</h2>
      {description && (
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-base leading-relaxed">{description}</p>
      )}
    </div>
  );
}
