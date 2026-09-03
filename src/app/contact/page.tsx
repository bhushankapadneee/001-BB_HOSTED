import ContactForm from "@/components/forms/ContactForm";
import WhatsAppCommunityCard from "@/app/contact/_components/WhatsAppCommunityCard";

export default function Page() {
  return (
    <section className="contact-page relative min-h-screen overflow-hidden pb-16 pt-28 md:pt-32">
      <div className="subpage-hero__glow" aria-hidden />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[.82fr_1.18fr]">
        <div>
          <span className="eyebrow">Get in touch</span>
          <h1 className="mt-4 text-4xl font-semibold md:text-6xl">Let&apos;s build something real.</h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-[var(--color-text-muted)]">Share your school, venue, event or build. We&apos;ll make the next step clear.</p>
          <div className="contact-page__details mt-7 grid gap-3 sm:grid-cols-2">
            <article><span aria-hidden>✉</span><div><b>Email support</b><a href="mailto:botbruzrobotics@gmail.com">botbruzrobotics@gmail.com</a></div></article>
            <article><span aria-hidden>⌖</span><div><b>Based in India</b><p>Projects delivered across venues and institutions.</p></div></article>
            <article><span aria-hidden>✓</span><div><b>Practical response</b><p>We&apos;ll recommend the most suitable Botbruz format.</p></div></article>
            <article><span aria-hidden>↗</span><div><b>Project ready</b><p>Share dates, location, audience and desired outcome.</p></div></article>
          </div>
          <WhatsAppCommunityCard />
        </div>
        <ContactForm compact />
      </div>
    </section>
  );
}
