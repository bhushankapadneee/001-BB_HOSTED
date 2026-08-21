"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const formats = [
  { title: "RC Jungle Adventure", copy: "Skill-based RC driving through modular spectator-friendly terrain.", video: "/roboarena/videos/rc-jungle.mp4", poster: "/roboarena/1-RCjungle.jpg", detail: "Terrain driving · timed challenges · live audience" },
  { title: "Robot Dog Arena", copy: "Guided quadruped demos that bring audiences close to real robotics.", video: "/roboarena/videos/robot-dog.mp4", poster: "/roboarena/2-robodog-new.png", detail: "Guided interaction · live demos · photo moments" },
  { title: "Combat & Racing Bots", copy: "Fast battles, races and elimination rounds built for crowds.", video: "/roboarena/videos/combat-racing.mp4", poster: "/roboarena/3-combat.jpg", detail: "Head-to-head action · race formats · commentary" },
  { title: "Humanoid Showcase", copy: "Live humanoid demonstrations for lobbies, atriums and events.", video: "/roboarena/videos/humanoid.mp4", poster: "/roboarena/4-humanoid-new.jpg", detail: "Live showcase · audience interaction · technology storytelling" },
];

export default function RoboArenaExperienceSlider() {
  const [active, setActive] = useState(0);
  const current = formats[active];
  const move = (step: number) => setActive((active + step + formats.length) % formats.length);

  return (
    <div id="formats" className="robo-slider-block container-x relative">
        <div className="robo-slider__heading grid gap-4 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <p className="flex items-center text-xs font-semibold uppercase tracking-[.18em] text-[#173b44]/65">
              <span className="mr-3 font-mono text-[var(--color-accent-2)]">01</span>
              <span>Experience Formats</span>
            </p>
            <h1 className="mt-4 text-3xl font-semibold text-[#102f38] md:text-4xl">Choose the format for your venue.</h1>
          </div>
          <div className="robo-slider__intro max-w-lg lg:justify-self-end">
            <p className="text-sm leading-6 text-[#173b44]/75">Live robotics for malls, campuses and events—planned and operated by one team.</p>
            <div className="mt-4 flex flex-wrap gap-2.5"><Link href="#formats" className="btn bg-[#102f38] text-white">Explore Formats</Link><Link href="#apply" className="btn border border-[#173b44]/25 bg-white/30 text-[#102f38] backdrop-blur-md">Plan an Arena</Link></div>
          </div>
        </div>

        <article className="robo-slider__card mt-7" aria-live="polite">
          <div className="robo-slider__media robo-slider__media--bg" aria-hidden="true">
            <video
              key={current.video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={current.poster}
              className="robo-slider__background-video"
            >
              <source src={current.video} type="video/mp4" />
            </video>
            <span className="robo-slider__media-scrim" />
          </div>
          <button
            className="robo-slider__card-arrow robo-slider__card-arrow--prev"
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous experience"
          >
            &lt;
          </button>
          <button
            className="robo-slider__card-arrow robo-slider__card-arrow--next"
            type="button"
            onClick={() => move(1)}
            aria-label="Next experience"
          >
            &gt;
          </button>
          <div className="robo-slider__content">
            <span className="section-index">{String(active + 1).padStart(2, "0")} / {String(formats.length).padStart(2, "0")}</span>

            {/* Detail: letter-by-letter stagger */}
            <AnimatePresence mode="wait">
              <motion.p
                key={`detail-${active}`}
                className="robo-slider__detail mt-auto flex flex-wrap"
                initial="hidden"
                animate="show"
                exit="hidden"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.014, delayChildren: 0.2 } },
                }}
              >
                {current.detail.split("").map((char, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 8, rotate: -6 },
                      show: { opacity: 1, y: 0, rotate: 0 },
                    }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    style={{ whiteSpace: "pre" }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.p>
            </AnimatePresence>
          </div>
        </article>

        <div className="robo-slider__controls" aria-label="Experience slide position">
          {formats.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(index)}
              className={`robo-slider__dot ${index === active ? "is-active" : ""}`}
              aria-label={`Show ${item.title}`}
              aria-current={index === active ? "true" : undefined}
            />
          ))}
        </div>
    </div>
  );
}
