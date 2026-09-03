"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/shared/Reveal";

type Chapter = {
  number: string;
  stage: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  closing?: string;
};

const story: Chapter[] = [
  {
    number: "01",
    stage: "The Beginning · Foundation",
    title: "Built on the competition floor",
    paragraphs: [
      "Botbruz started as a group of passionate robotics hobbyists and engineers who came together through national and international robotics competitions. Countless hours were spent building robots, experimenting with electronics, mechanics, and automation, and pushing limits on the competition floor.",
      "During this phase, the team realized something powerful — robotics could be more than a competition or a classroom subject. It could become an experience that anyone could enjoy, learn from, and connect with.",
    ],
    closing: "This stage laid the foundation of Botbruz.",
  },
  {
    number: "02",
    stage: "The Build Phase · Engineering & Growth",
    title: "Engineering experiences from the ground up",
    paragraphs: [
      "With a clear vision, the team began engineering robotics games and systems from scratch. Every arena, robot, and interaction was designed with:",
    ],
    bullets: [
      "Premium design and professional aesthetics",
      "Autonomous and intelligent features",
      "Safe and scalable systems for all age groups",
      "Real-world engineering principles",
    ],
    closing:
      "This phase marked the transition from hobby projects to structured robotics experiences. Botbruz started executing workshops, building installations, and testing concepts in real environments — gaining trust and recognition.",
  },
  {
    number: "03",
    stage: "The Present · National Impact",
    title: "A unified robotics ecosystem",
    paragraphs: ["Today, Botbruz operates as a multi-vertical robotics brand with a national presence. Through:"],
    bullets: [
      "RoboArena — immersive robotics gaming and entertainment",
      "Botbruz Edutech — hands-on robotics education and training",
      "Automation Solutions — custom robotics and process automation",
    ],
    closing:
      "Botbruz delivers large-scale installations, professional workshops, and experiential activations across malls, schools, and public spaces in India. What began at the grassroots level has evolved into a premium, experience-driven robotics ecosystem — shaping how India learns, plays, and interacts with robotics.",
  },
  {
    number: "04",
    stage: "Our Mission",
    title: "Bridging learning and real-world application",
    paragraphs: [
      "At Botbruz, our mission is to bridge the gap between learning and real-world application through robotics.",
      "We are committed to:",
    ],
    bullets: [
      "Delivering practical, hands-on robotics education",
      "Creating immersive robotics experiences that inspire curiosity",
      "Making advanced technology accessible, engaging, and meaningful",
      "Empowering the next generation of innovators, engineers, and creators",
    ],
    closing: "Every solution we build — whether an arena, a workshop, or a product — is designed to educate, excite, and elevate.",
  },
  {
    number: "05",
    stage: "Our Reach",
    title: "From Pune to projects across India",
    paragraphs: [
      "Botbruz has grown from a passion-driven initiative into a multi-vertical robotics ecosystem. Through RoboArena, Botbruz Edutech, and Automation Solutions, we collaborate with malls, schools, institutions, and communities across India.",
      "Our presence spans:",
    ],
    bullets: [
      "Large-scale robotics installations",
      "Educational workshops and training programs",
      "Public events, exhibitions, and experiential activations",
    ],
    closing: "Each project strengthens our mission to make robotics a part of everyday life.",
  },
];

const values = [
  { number: "01", title: "Hands-on first", copy: "People understand technology best when they build and use it." },
  { number: "02", title: "Engineering excellence", copy: "Every system is designed for quality, safety and dependable operation." },
  { number: "03", title: "Accessible innovation", copy: "Advanced robotics should feel engaging, useful and within reach." },
  { number: "04", title: "Real-world impact", copy: "Every project must educate, excite or solve a meaningful need." },
];

function StoryRow({ item, index }: { item: Chapter; index: number }) {
  const isRight = index % 2 === 1;
  return (
    <motion.article
      className={`about-timeline__row ${isRight ? "is-right" : "is-left"}`}
      initial={{ opacity: 0, y: 60, rotate: isRight ? 3.5 : -3.5, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.span
        className="about-timeline__dot"
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {item.number}
      </motion.span>
      <div className="about-timeline__card">
        <span>{item.stage}</span>
        <h3>{item.title}</h3>
        {item.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {item.bullets && (
          <ul className="about-timeline__list">
            {item.bullets.map((bullet, bi) => (
              <motion.li
                key={bullet}
                initial={{ opacity: 0, x: isRight ? 22 : -22 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.45, delay: bi * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                {bullet}
              </motion.li>
            ))}
          </ul>
        )}
        {item.closing && <p className="about-timeline__closing">{item.closing}</p>}
      </div>
    </motion.article>
  );
}

export default function Process() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 0.75", "end 0.4"] });
  const markerY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.3, 0.8]);

  return (
    <>
      <section id="about" className="about-timeline-section compact-section">
        <div className="container-x">
            <div className="about-timeline mx-auto max-w-5xl" ref={trackRef}>
            <motion.div className="about-timeline__marker" style={{ top: markerY }} aria-hidden>
              <motion.span className="about-timeline__marker-glow" style={{ scale: glowScale }} />
            </motion.div>
            {story.map((item, index) => (
              <StoryRow item={item} index={index} key={item.number} />
            ))}
          </div>
        </div>
      </section>

      <section className="about-purpose compact-section">
        <div className="container-x">
          <div className="about-values">
            <div className="about-values__head"><span className="eyebrow">Our core values</span><h2>What guides every build.</h2></div>
            <div className="about-values__grid">
              {values.map((value, index) => (
                <Reveal key={value.number} delay={index * 0.06}>
                  <article><span>{value.number}</span><h3>{value.title}</h3><p>{value.copy}</p></article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
