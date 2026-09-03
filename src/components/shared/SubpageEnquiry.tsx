import ContactForm from "@/components/forms/ContactForm";

export default function SubpageEnquiry({
  eyebrow = "Start a project",
  title = "Tell us what you want to build",
  description = "Share the venue, audience, timeline and outcome you have in mind. We’ll recommend a practical next step.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section id="apply" className="subpage-enquiry relative overflow-hidden py-14 md:py-18">
      <div className="subpage-enquiry__glow" aria-hidden />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[.78fr_1.22fr]">
        <div className="subpage-enquiry__intro">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">{title}</h2>
          <p className="mt-4 max-w-lg text-sm leading-6 text-[var(--color-text-muted)]">{description}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <div className="subpage-enquiry__note"><b>Clear recommendation</b><span>Get the right format, scope and next step.</span></div>
            <div className="subpage-enquiry__note"><b>Human follow-up</b><span>Your enquiry is reviewed by the Botbruz team.</span></div>
          </div>
        </div>
        <ContactForm compact />
      </div>
    </section>
  );
}
