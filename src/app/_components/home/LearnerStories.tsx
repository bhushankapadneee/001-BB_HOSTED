"use client";

import { useRef } from "react";
import Image from "next/image";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const classroomMoments = [
  { title: "Build the first circuit", caption: "Learners discover that every working robot begins with a simple connection.", image: "/homepage/For learners/2.jpg" },
  { title: "Code movement into life", caption: "Small experiments turn logic, sensors and motion into visible results.", image: "/homepage/For learners/3.jpg" },
  { title: "Prototype without fear", caption: "Students test, improve and learn why the first idea is only the beginning.", image: "/homepage/For learners/4.jpg" },
  { title: "Collaborate around challenges", caption: "Teams communicate, divide roles and solve engineering problems together.", image: "/homepage/For learners/5.jpg" },
  { title: "Take robotics into the arena", caption: "Building becomes more meaningful when ideas are tested in the real world.", image: "/homepage/For learners/6.jpg" },
];

export default function LearnerStories() {
  const railRef = useRef<HTMLDivElement>(null);

  const move = (direction: number) => {
    railRef.current?.scrollBy({
      left: direction * Math.min(620, window.innerWidth * 0.82),
      behavior: "smooth",
    });
  };

  return (
    <section className="classroom-section" id="team">
      <div className="container-x classroom-section__layout">
        <div className="classroom-section__header">
          <span className="classroom-section__kicker">006 · Who We Serve</span>
          <h2>For learners who grow by doing.</h2>
          <p>Guided challenges turn curiosity into practical skills, creative confidence and stronger teamwork.</p>
          <div className="classroom-section__controls">
            <button type="button" onClick={() => move(-1)} aria-label="Previous classroom moments"><FiArrowLeft /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next classroom moments"><FiArrowRight /></button>
          </div>
        </div>
        <div className="classroom-section__viewport">
          <div className="classroom-section__track" ref={railRef}>
            {classroomMoments.map((moment) => (
              <article className="classroom-moment" key={moment.title}>
                <div className="classroom-moment__image">
                  <Image src={moment.image} alt={moment.title} fill className="object-cover" sizes="(min-width: 900px) 290px, 72vw" />
                </div>
                <div className="classroom-moment__copy">
                  <h3>{moment.title}</h3>
                  <p>{moment.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
