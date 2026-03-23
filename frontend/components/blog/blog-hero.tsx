import { HeroAccentHaze } from "@/components/ui/hero-accent-haze";
import { Reveal } from "@/components/ui/reveal";

interface BlogHeroProps {
  badge?: string;
  title: string;
  description?: string;
  compact?: boolean;
}

export function BlogHero({
  badge,
  title,
  description,
  compact = false,
}: BlogHeroProps) {
  return (
    <section
      className={
        compact
          ? "theme-dark relative overflow-hidden pt-32 pb-10 md:pt-44 md:pb-16 lg:pt-[200px] lg:pb-[88px] xl:pb-[100px]"
          : "theme-dark relative overflow-hidden py-32 md:py-40 lg:py-[185px]"
      }
    >
      <HeroAccentHaze />
      <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-8">
        <Reveal className="text-center">
          {badge && (
            <div className="mb-3.5 inline-block rounded-full border border-edge px-4 py-1.5">
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-text-tertiary">
                {badge}
              </span>
            </div>
          )}
          {title && (
            <h1 className="mb-4 mt-2 text-4xl font-medium tracking-tight text-text-primary md:text-5xl lg:text-6xl">
              {title}
            </h1>
          )}
          {description && (
            <p className="mx-auto max-w-[750px] text-text-secondary leading-relaxed">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
