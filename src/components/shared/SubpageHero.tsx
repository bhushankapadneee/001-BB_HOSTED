import Link from "next/link";

type Feature = { title: string; copy: string; icon: string };

export default function SubpageHero({
  title,
  description,
  primary,
  secondary,
  features,
}: {
  badge: string;
  title: string;
  description: string;
  primary?: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href: string; external?: boolean };
  features?: Feature[];
}) {
  return (
    <section className="subpage-hero relative overflow-hidden pt-28 md:pt-32">
      <div className="subpage-hero__glow" aria-hidden />
      <div className="container-x relative text-center">
        <h1 className="subpage-hero__title mx-auto mt-5 max-w-4xl">{title}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[var(--color-text-muted)] md:text-base">{description}</p>
        {(primary || secondary) && (
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {primary && (
              <Link
                href={primary.href}
                className="btn btn-primary"
                target={primary.external ? "_blank" : undefined}
                rel={primary.external ? "noopener noreferrer" : undefined}
              >
                {primary.label}
              </Link>
            )}
            {secondary && (
              <Link
                href={secondary.href}
                className="btn btn-outline"
                target={secondary.external ? "_blank" : undefined}
                rel={secondary.external ? "noopener noreferrer" : undefined}
              >
                {secondary.label}
              </Link>
            )}
          </div>
        )}
        {features && features.length > 0 && (
          <div className="subpage-hero__features mx-auto mt-11 grid max-w-4xl gap-4 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="subpage-hero__feature">
                <span className="subpage-hero__icon" aria-hidden>{feature.icon}</span>
                <h2>{feature.title}</h2>
                <p>{feature.copy}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
