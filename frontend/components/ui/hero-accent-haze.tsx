/**
 * Decorative accent haze for hero sections — very subtle radial blurs with
 * slow smoky motion. Keep behind content (sibling uses relative z-10).
 */
export function HeroAccentHaze() {
  return (
    <div className="hero-accent-haze" aria-hidden="true">
      <div className="hero-accent-haze__blob hero-accent-haze__blob--a" />
      <div className="hero-accent-haze__blob hero-accent-haze__blob--b" />
      <div className="hero-accent-haze__blob hero-accent-haze__blob--c" />
    </div>
  );
}
