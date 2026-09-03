"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiX } from "react-icons/fi";
import SectionHeading from "@/components/shared/SectionHeading";
import { caseStudies } from "@/data/home";

type Study = (typeof caseStudies)[number];

export default function Projects() {
  const [selected, setSelected] = useState<Study | null>(null);

  useEffect(() => {
    if (!selected) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", close);
    };
  }, [selected]);

  return (
    <section className="field-projects" id="case-studies">
      <div className="container-x">
        <div className="field-projects__head">
          <SectionHeading
            index="005"
            title="Botbruz in the real world"
            description="Explore installations, learning spaces and live robotics experiences. Select any project for the full story."
          />
        </div>
        <div className="field-projects__viewport">
          <div className="field-projects__track">
            {[...caseStudies, ...caseStudies].map((study, index) => {
              const duplicate = index >= caseStudies.length;
              return (
                <button
                  className="field-project-card"
                  type="button"
                  key={`${study.slug}-${index}`}
                  onClick={() => setSelected(study)}
                  aria-hidden={duplicate}
                  tabIndex={duplicate ? -1 : 0}
                >
                  <span className="field-project-card__media">
                    <Image src={study.image} alt="" fill className="object-cover" sizes="(min-width: 900px) 340px, 78vw" />
                    <span className="field-project-card__shade" />
                    <span className="field-project-card__open">View project <FiArrowRight /></span>
                  </span>
                  <span className="field-project-card__copy">
                    <small>{study.client}</small>
                    <strong>{study.title}</strong>
                    <span>{study.summary}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.currentTarget === event.target) setSelected(null);
            }}
          >
            <motion.article
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <button className="project-modal__close" type="button" onClick={() => setSelected(null)} aria-label="Close project details"><FiX /></button>
              <div className="project-modal__image">
                <Image src={selected.image} alt={selected.title} fill className="object-cover" sizes="(min-width: 900px) 50vw, 100vw" />
              </div>
              <div className="project-modal__content">
                <span>{selected.client}</span>
                <h3 id="project-modal-title">{selected.title}</h3>
                <p>{selected.summary}</p>
                <div className="project-modal__metrics">
                  {selected.metrics.map((metric) => (
                    <div key={metric.label}><strong>{metric.value}</strong><small>{metric.label}</small></div>
                  ))}
                </div>
                <h4>What the project includes</h4>
                <ul>
                  {selected.body.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
