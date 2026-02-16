interface SectionHeaderProps {
  badge?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeader({ badge, title, description, align = 'center', light = false }: SectionHeaderProps) {
  return (
    <div className={`flex flex-col gap-4 mb-12 md:mb-16 ${align === 'center' ? 'items-center text-center' : 'items-start text-left'}`}>
      {badge && (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase ${
          light 
            ? 'bg-white/10 text-white border border-white/20' 
            : 'bg-primary/10 text-primary border border-primary/20'
        }`}>
          {badge}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl font-bold tracking-tight ${light ? 'text-white' : 'text-foreground'}`}>
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl text-lg md:text-xl leading-relaxed ${light ? 'text-white/80' : 'text-muted-foreground'}`}>
          {description}
        </p>
      )}
    </div>
  );
}
