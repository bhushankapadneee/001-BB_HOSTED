"use client";

import Image from "next/image";
import { FaLinkedinIn } from "react-icons/fa6";
import Reveal from "@/components/shared/Reveal";

const leaders = [
  {
    name: "Mr. Shubham Nemade",
    role: "Co-Founder",
    image: "/about/1-Shubham.png",
    linkedin: "https://www.linkedin.com/in/shubham-nemade-851063170/",
  },
  {
    name: "Mr. Shahabaj Gawali",
    role: "Co-Founder",
    image: "/about/2-shahabaj.png",
    linkedin: "https://www.linkedin.com/in/shahabaj-gawali-771073170/",
  },
  {
    name: "Ms. Anuja Karhu",
    role: "Co-Founder",
    image: "/about/3-Anuja.png",
    linkedin: "https://www.linkedin.com/in/anuja-bansod-karhu-75b14917/",
  },
];

export default function Leadership() {
  return (
    <section className="leadership" aria-labelledby="leadership-title">
      <div className="container-x">
        <Reveal>
          <div className="leadership__head">
            <h2 id="leadership-title">The people behind Botbruz.</h2>
            <p>Founders building practical robotics experiences across education, events and engineering.</p>
          </div>
        </Reveal>

        <div className="leadership-grid">
          {leaders.map((leader, index) => (
            <Reveal key={leader.name} delay={0.08 + index * 0.08}>
              <article className="leadership-card">
                <a className="leadership-card__photo" href={leader.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`Open ${leader.name}'s LinkedIn profile`}>
                  <Image
                   
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role} at Botbruz`}
                    fill
                    className="leadership-card__image"
                    sizes="(max-width: 700px) 86vw, (max-width: 1050px) 44vw, 320px"
                  />
                  <span className="leadership-card__linkedin" aria-hidden="true"><FaLinkedinIn /></span>
                </a>
                <div className="leadership-card__id">
                  <h3>{leader.name}</h3>
                  <span className="leadership-card__role">{leader.role}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
