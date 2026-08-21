import SubpageHero from "@/components/shared/SubpageHero";
import SubpageEnquiry from "@/components/shared/SubpageEnquiry";

export default function StorePage() {
  return (
    <>
      <SubpageHero badge="Botbruz Store" title="Botbruz Store" description="We’re working on something good — check back soon." />

      <section className="compact-section relative">
        <div className="container-x text-center py-24 store-coming-soon">
          <p className="text-3xl font-semibold store-coming-soon__title">Store coming soon.</p>
          <p className="mt-4 text-sm text-[var(--color-text-muted)] store-coming-soon__copy">We’re preparing hardware and kits for launch. Stay tuned.</p>
          <div className="store-coming-soon__sparkles" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>

      <SubpageEnquiry eyebrow="Source your build" description="Share your project and quantity. We’ll shortlist the right hardware." />
    </>
  );
}
