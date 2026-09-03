"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

// The fixed part of the headline stays put; only this trailing word cycles.
const cyclingWords = [
  "experienced.",
  "engineered.",
  "imagined.",
  "played with.",
  "mastered.",
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % cyclingWords.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero-video-section relative flex min-h-screen items-end overflow-hidden pb-14 pt-32 md:pb-16 md:pt-40">
      <video
        className="hero-background-video absolute inset-0 h-full w-full"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/homepage/00.jpg"
        aria-hidden="true"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>
      <div className="container-x hero-content-shell relative z-10">
        <motion.div
          className="hero-content-panel max-w-[680px] text-white"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
        >
          <motion.span
            className="hero-eyebrow mb-5 inline-flex"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
          >
            Play · Learn · Build
          </motion.span>
          <motion.h1
            className="hero-title font-medium leading-[.98]"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease }}
          >
            Robotics made to be
            <br />
            <span className="hero-cycle-wrap">
              <AnimatePresence mode="wait">
                <motion.span
                  key={cyclingWords[wordIndex]}
                  className="hero-cycle-word"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -22 }}
                  transition={{ duration: 0.55, ease }}
                >
                  {cyclingWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>
          <motion.p
            className="mt-5 max-w-xl text-[14px] leading-relaxed text-white/75 md:text-[16px]"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
          >
            Live robotics, learning and hardware — one connected Botbruz
            ecosystem.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
          >
            <Link href={site.contactHref} className="btn hero-primary-button">
              Plan a Botbruz Project
            </Link>
            <Link href="/roboarena" className="btn hero-outline-button">
              Explore RoboArena
            </Link>
          </motion.div>
        </motion.div>
      </div>
      <div className="hero-bottom-accent" aria-hidden="true" />
    </section>
  );
}
