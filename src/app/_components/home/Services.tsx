"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { FiArrowRight, FiPause, FiPlay } from "react-icons/fi";

const ECOSYSTEM = [
  {
    id: "experience",
    number: "01",
    label: "EXPERIENCE",
    title: "RoboArena",
    headline: "Robotics people can step into.",
    description:
      "Battle bots, RC challenges and interactive robot showcases—designed and operated end to end for venues and events.",
    video: "/homepage/roboarena.mp4",
    poster: "/homepage/roboarena-poster.jpg",
    href: "/roboarena",
    features: [
      "Robot battles",
      "RC racing",
      "Humanoid showcases",
      "Mall activations",
    ],
  },
  {
    id: "learn",
    number: "02",
    label: "LEARN",
    title: "Botbruz Edutech",
    headline: "Confidence built through real engineering.",
    description:
      "Practical workshops, curriculum and innovation labs help learners understand electronics, coding, AI and robotics by building working systems.",
    video: "/homepage/edutech.mp4",
    poster: "/homepage/edutech-poster.jpg",
    href: "/edutech",
    features: [
      "Innovation labs",
      "School programs",
      "Workshops",
      "Teacher enablement",
    ],
  },
  {
    id: "build",
    number: "03",
    label: "AUTOMATE",
    title: "Automation Solutions",
    headline: "Automation engineered around how your business runs.",
    description:
      "Custom robotics, process automation and systems integration for manufacturers, warehouses and product teams — designed, built and supported end to end.",
    video: "/homepage/store.mp4",
    poster: "/homepage/store-poster.jpg",
    href: "/automation-solutions",
    features: [
      "Custom robotics",
      "Process automation",
      "IoT & integration",
      "Retrofits & support",
    ],
  },
];

export default function Services() {
  const [activeEcosystem, setActiveEcosystem] = useState(0);
  const [playingCard, setPlayingCard] = useState<number | null>(null);
  const cardVideoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const reduceMotion = useReducedMotion();

  const pauseAllCardVideos = () => {
    cardVideoRefs.current.forEach((video) => video?.pause());
    setPlayingCard(null);
  };

  const toggleCardVideo = (index: number) => {
    const video = cardVideoRefs.current[index];
    if (!video) return;

    if (playingCard === index) {
      video.pause();
      setPlayingCard(null);
      return;
    }

    pauseAllCardVideos();

    video.play().catch(() => {
      /* ignore autoplay policy blocks */
    });
    setPlayingCard(index);
  };

  useEffect(() => {
    const videos = cardVideoRefs.current;

    return () => {
      videos.forEach((video) => video?.pause());
    };
  }, []);

  const activeWorld = ECOSYSTEM[activeEcosystem];

  return (
    <section
      className="ecosystem-showcase"
      id="services"
      aria-labelledby="ecosystem-showcase-title"
    >
      <div className="container-x">
        <div className="ecosystem-showcase__section-label">
          <span>003</span>
          <span>Capabilities</span>
        </div>

        <div className="ecosystem-showcase__frame">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWorld.id}
              className="ecosystem-showcase__background"
              initial={false}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.7 }}
              aria-hidden="true"
            >
              <Image
                src={activeWorld.poster}
                alt=""
                fill
                sizes="100vw"
                className="ecosystem-showcase__background-image"
                aria-hidden="true"
              />
            </motion.div>
          </AnimatePresence>

          <div
            className="ecosystem-showcase__background-overlay"
            aria-hidden="true"
          />

          <div className="ecosystem-showcase__main">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeWorld.id}
                className="ecosystem-showcase__content"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduceMotion
                    ? undefined
                    : {
                        opacity: 0,
                        y: -10,
                      }
                }
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="ecosystem-showcase__kicker">
                  <span />
                  ONE CONNECTED COMPANY
                </div>

                <h2 id="ecosystem-showcase-title">
                  {activeWorld.headline}
                </h2>

                <p className="ecosystem-showcase__description">
                  {activeWorld.description}
                </p>

                <div className="ecosystem-showcase__features">
                  {activeWorld.features.slice(0, 3).map((feature) => (
                    <span key={feature}>{feature}</span>
                  ))}
                </div>

                <Link
                  href={activeWorld.href}
                  className="ecosystem-showcase__button"
                >
                  Explore {activeWorld.title}
                  <FiArrowRight aria-hidden="true" size={17} />
                </Link>
              </motion.div>
            </AnimatePresence>

            <div
              className="ecosystem-showcase__cards"
              role="tablist"
              aria-label="Botbruz business worlds"
            >
              {ECOSYSTEM.map((world, index) => {
                const isActive = activeEcosystem === index;

                return (
                  <div
                    role="tab"
                    tabIndex={0}
                    aria-selected={isActive}
                    className={`ecosystem-showcase__card ${
                      isActive ? "is-active" : ""
                    }`}
                    key={world.id}
                    onClick={() => setActiveEcosystem(index)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setActiveEcosystem(index);
                      }
                    }}
                  >
                    <video
                      ref={(element) => {
                        cardVideoRefs.current[index] = element;
                      }}
                      muted
                      loop
                      playsInline
                      preload="none"
                      poster={world.poster}
                      aria-hidden="true"
                    >
                      <source src={world.video} type="video/mp4" />
                    </video>

                    <button
                      type="button"
                      className="ecosystem-showcase__card-play"
                      aria-pressed={playingCard === index}
                      aria-label={
                        playingCard === index ? "Pause preview" : "Play preview"
                      }
                      onClick={(event) => {
                        event.stopPropagation();
                        setActiveEcosystem(index);
                        toggleCardVideo(index);
                      }}
                    >
                      {playingCard === index ? <FiPause /> : <FiPlay />}
                    </button>

                    <span
                      className="ecosystem-showcase__card-overlay"
                      aria-hidden="true"
                    />

                    <span className="ecosystem-showcase__card-label">
                      {world.label}
                    </span>

                    <strong>{world.title}</strong>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
