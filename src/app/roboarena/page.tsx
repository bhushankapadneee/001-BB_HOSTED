import Image from "next/image";
import Reveal from "@/components/shared/Reveal";
import RoboArenaExperienceSlider from "@/app/roboarena/_components/RoboArenaExperienceSlider";
import RoboArenaMediaGallery from "@/app/roboarena/_components/RoboArenaMediaGallery";
import SubpageEnquiry from "@/components/shared/SubpageEnquiry";
import { testimonials } from "@/data/roboarena";

const pillars = [
  { title: "Modular by design", copy: "Sized for atriums, campuses and exhibition halls." },
  { title: "Operated end to end", copy: "Equipment, crew, safety and flow in one system." },
  { title: "Built for participation", copy: "Visible, interactive and easy to remember." },
];

export default function RoboArenaPage() {
  return (
    <>
      <section className="robo-home relative overflow-hidden px-0 py-10 md:py-12">
        <Image
          src="/roboarena/1-RCjungle.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="robo-home__background-video"
          aria-hidden="true"
        />
        <div className="robo-home__frost" aria-hidden />
        <div className="robo-hero__grid" aria-hidden />
        <RoboArenaExperienceSlider />
      </section>

      <section className="compact-section">
        <div className="container-x">
          <div className="mx-auto max-w-2xl text-center"><span className="eyebrow">Why RoboArena</span><h2 className="mt-4 text-3xl font-semibold md:text-4xl">Designed for venues. Remembered by crowds.</h2></div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">{pillars.map((pillar, i) => <Reveal key={pillar.title} delay={i * .08}><article className="card h-full p-5"><span className="section-index">0{i + 1}</span><h3 className="mt-4 text-lg font-semibold">{pillar.title}</h3><p className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">{pillar.copy}</p></article></Reveal>)}</div>
        </div>
      </section>

      <RoboArenaMediaGallery />

      <section className="review-strip">
        <div className="container-x">
          <div className="review-strip__head">
            <div>
              <span className="review-strip__kicker">RoboArena testimonials</span>
              <h2 className="review-strip__heading">What partners say about the experience</h2>
            </div>
          </div>

          <div className="review-strip__grid">
            {testimonials.slice(0, 3).map((testimonial) => (
              <article key={testimonial.name}>
                <span>“</span>
                <p>{testimonial.quote}</p>
                <footer>
                  <strong>{testimonial.name}</strong>
                  <small>{testimonial.role}</small>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SubpageEnquiry eyebrow="Plan your RoboArena" description="Share your venue, space and dates. We’ll shape the right live format." />
    </>
  );
}
