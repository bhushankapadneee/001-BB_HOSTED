import Image from "next/image";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import SubpageHero from "@/components/shared/SubpageHero";
import SubpageEnquiry from "@/components/shared/SubpageEnquiry";

const tracks = [
  {
    age: "Ages 6–9",
    title: "Robotics Explorers",
    copy: "Simple machines, motors and sensors taught through guided builds.",
    image: "/edutech/1-explorer.jpg",
    points: ["Simple machines", "Sensors and motors", "Guided projects"],
  },
  {
    age: "Ages 10–13",
    title: "STEM Builders",
    copy: "Coding and mechanisms connected through practical team challenges.",
    image: "/edutech/2-builder.jpg",
    points: ["Beginner coding", "Robotics mechanisms", "Team challenges"],
  },
  {
    age: "Ages 14–18",
    title: "Advanced Robotics Lab",
    copy: "Microcontrollers, AI basics and system design for advanced projects.",
    image: "/edutech/3-advanced.jpg",
    points: ["Arduino and ESP32", "AI and vision", "Capstone projects"],
  },
];

const audiences = [
  { title: "Schools & Institutions", copy: "Innovation labs, curriculum and teacher training." },
  { title: "After-School Programs", copy: "Progressive robotics and coding batches." },
  { title: "Workshops & Camps", copy: "Focused, high-energy hands-on sessions." },
];

export default function EduTechPage() {
  return (
    <>
      <SubpageHero badge="Botbruz Edutech" title="Learning becomes real when students build it." description="Age-aligned robotics, coding and AI — from first build to launch." primary={{ label: "Explore Edutech", href: "https://botbruzedutech.com/", external: true }} secondary={{ label: "Plan a Program", href: "#apply" }} />

      <section id="tracks" className="compact-section relative">
        <div className="container-x">
          <SectionHeading index="01" eyebrow="Learning Tracks" title="Three tracks. One clear path." description="From first builds to independent robotics projects." />
          <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
            {tracks.map((track, i) => (
              <Reveal key={track.title} delay={i * 0.1}>
                <article className="card flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[16/7]"><Image src={track.image} alt={track.title} fill className="object-cover" /></div>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="section-index">{track.age}</span>
                    <h3 className="mt-2 text-lg font-medium">{track.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">{track.copy}</p>
                    <ul className="mt-3 flex flex-1 flex-col gap-1.5 border-t border-[var(--color-border)] pt-3 text-xs text-[var(--color-text-muted)]">
                      {track.points.map((p) => (
                        <li key={p} className="flex items-start gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)]" />{p}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="compact-section relative">
        <div className="container-x">
          <SectionHeading index="02" eyebrow="Who It's For" title="Made to fit your setting." />
          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <div className="card h-full p-5">
                  <h3 className="text-lg font-medium">{a.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">{a.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SubpageEnquiry eyebrow="Plan an Edutech program" description="Share the age group, student count and goal. We’ll recommend the right track." />
    </>
  );
}
