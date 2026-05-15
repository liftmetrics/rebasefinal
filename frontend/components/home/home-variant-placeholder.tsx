type HomeVariantPlaceholderProps = {
  title: string;
  description: string;
};

export function HomeVariantPlaceholder({ title, description }: HomeVariantPlaceholderProps) {
  return (
    <section className="home-hero-section hp-glass theme-dark relative overflow-hidden bg-dark pt-40 pb-24 md:pt-52 md:pb-36">
      <div className="home-hero-foreground relative z-10 mx-auto max-w-[960px] px-6 lg:px-8">
        <p className="mb-5 font-mono text-[13px] uppercase tracking-[0.14em] text-text-tertiary">
          Homepage Test Page
        </p>
        <h1 className="max-w-[820px] text-[clamp(2.75rem,12vw,5rem)] font-semibold leading-[1.02] tracking-tight text-text-primary">
          {title}
        </h1>
        <p className="mt-6 max-w-[620px] text-[18px] leading-[1.6] text-text-secondary md:text-[21px]">
          {description}
        </p>
        <div className="mt-10 rounded-3xl border border-edge bg-surface/70 p-6 backdrop-blur">
          <p className="text-[15px] leading-[1.65] text-text-secondary">
            Placeholder route for controlled testing. This page is noindexed,
            excluded from the sitemap, and not linked from public navigation.
          </p>
        </div>
      </div>
    </section>
  );
}
