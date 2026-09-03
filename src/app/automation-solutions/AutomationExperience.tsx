"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiBox,
  FiCheckCircle,
  FiClipboard,
  FiCpu,
  FiEdit3,
  FiGitBranch,
  FiHardDrive,
  FiLayers,
  FiSettings,
  FiSun,
  FiTool,
  FiZap,
} from "react-icons/fi";
import styles from "./automation.module.css";

const core = [
  {
    icon: FiSettings,
    title: "Mechanical Engineering & Design",
    text: "Precision mechanical engineering from concept to production-ready design.",
    image: "/automation-sol/card-digital-twin.jpg",
    alt: "Digital industrial automation engineering system",
  },
  {
    icon: FiCpu,
    title: "Industrial Automation",
    text: "Smart automation systems that improve productivity, accuracy and safety.",
    image: "/automation-sol/card-production-arm.jpg",
    alt: "Industrial robot arm on an automated production line",
  },
  {
    icon: FiLayers,
    title: "Conveyor & Material Handling",
    text: "Reliable material movement systems engineered around your production flow.",
    image: "/automation-sol/card-workflow.jpg",
    alt: "Workflow automation control interface",
  },
];

const cards = [
  { icon: FiSettings, title: "Mechanical Engineering & Design", copy: "Concept-to-detail engineering.", points: ["3D CAD modelling", "Machine & mechanism design", "Fixtures, jigs & structures", "Pneumatic systems"] },
  { icon: FiGitBranch, title: "Industrial Automation", copy: "Control systems for safer, faster operations.", points: ["PLC automation", "HMI systems", "Sensors & I/O", "Motor & drive control"] },
  { icon: FiLayers, title: "Conveyor & Material Handling", copy: "Material flow engineered for your plant.", points: ["MDR conveyors", "Belt & roller conveyors", "Transfer systems", "Sorting mechanisms"] },
  { icon: FiBox, title: "Custom Machines & Mechanisms", copy: "Purpose-built machines for special processes.", points: ["SPMs", "Automated fixtures", "Pick-and-place", "Lifting systems"] },
  { icon: FiCpu, title: "Control Systems & Electrical", copy: "Industrial controls integrated with mechanics.", points: ["PLC panels", "Motor & drive control", "Industrial cabling", "Safety circuits"] },
  { icon: FiZap, title: "Installation & Commissioning", copy: "On-site execution through final handover.", points: ["Mechanical erection", "Field wiring", "Testing & calibration", "Operator handover"] },
];

const workflow = [
  { name: "Concept", icon: FiSun },
  { name: "Design", icon: FiEdit3 },
  { name: "Engineering", icon: FiSettings },
  { name: "Fabrication", icon: FiTool },
  { name: "Automation", icon: FiCpu },
  { name: "FAT", icon: FiClipboard },
  { name: "Installation", icon: FiHardDrive },
  { name: "Commissioning", icon: FiCheckCircle },
];

export default function AutomationExperience() {
  const scroller = useRef<HTMLDivElement>(null);
  const move = (direction: number) => scroller.current?.scrollBy({ left: direction * 330, behavior: "smooth" });

  return (
    <>
      <section className={styles.hero}>
        <Image
          src="/automation-sol/industrial-automation-hero-poster.webp"
          alt=""
          fill
          priority
          aria-hidden="true"
          className={styles.heroPoster}
          sizes="100vw"
        />
        <video
          className={styles.heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/automation-sol/industrial-automation-hero-poster.webp"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src="/automation-sol/industrial-automation-hero.mp4" type="video/mp4" />
        </video>
        <div className={styles.heroFade} />
        <div className={`container-x ${styles.heroInner}`}>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={styles.heroCopy}
          >
            <span className={styles.kicker}>Smarter • Faster • Reliable</span>
            <h1><strong>Automation</strong><span>Solutions</span></h1>
            <p>Engineering & Automation Solutions for Industrial Operations</p>
            <div className={styles.heroActions}>
              <Link className="btn btn-primary" href="/contact">Discuss Your Project <FiArrowRight /></Link>
              <Link className="btn btn-outline" href="#capabilities">Request a Consultation <FiArrowRight /></Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className={styles.storySection}>
        <div className={`container-x ${styles.storyGrid}`}>
          <div className={styles.storyList}>
            {core.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  className={styles.storyItem}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: .35 }}
                  transition={{ delay: i * .08 }}
                  whileHover={{ x: 7 }}
                >
                  <div className={styles.storyIcon}><Icon /></div>
                  <div><h2>{item.title}</h2><p>{item.text}</p></div>
                  <FiArrowRight className={styles.storyArrow} />
                </motion.article>
              );
            })}
          </div>

          <motion.div
            className={styles.imageCluster}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .25 }}
            transition={{ duration: .65 }}
          >
            {core.map((item, index) => (
              <motion.figure
                key={item.image}
                className={`${styles.imageTile} ${index === 0 ? styles.imageTileTop : index === 1 ? styles.imageTileLarge : styles.imageTileBottom}`}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
              >
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 900px) 80vw, 32vw" />
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="capabilities" className={styles.capabilitySection}>
        <div className="container-x">
          <div className={styles.sectionTop}>
            <div><span className={styles.eyebrow}>Our Core Capabilities</span><h2>End-to-End Engineering & Automation</h2></div>
            <div className={styles.scrollButtons}>
              <button onClick={() => move(-1)} aria-label="Previous capability"><FiArrowLeft /></button>
              <button onClick={() => move(1)} aria-label="Next capability"><FiArrowRight /></button>
            </div>
          </div>
          <div ref={scroller} className={styles.cardScroller}>
            {cards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.article key={card.title} className={styles.capCard} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: Math.min(i * .05, .25) }} whileHover={{ y: -6 }}>
                  <div className={styles.cardMeta}><span className={styles.cardIcon}><Icon /></span><span>0{i + 1}</span></div>
                  <h3>{card.title}</h3><p>{card.copy}</p>
                  <ul>{card.points.map(point => <li key={point}>{point}</li>)}</ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={styles.projectSection}>
        <div className="container-x">
          <motion.div className={styles.projectCard} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }}>
            <Image src="/automation-sol/Conveyor.png" alt="Heavy-duty MDR automation conveyor line" fill className={styles.projectImage} sizes="100vw" />
            <div className={styles.projectOverlay} />
            <div className={styles.projectContent}>
              <span>Featured Project</span>
              <h2>Heavy-Duty MDR<br />Automation Conveyor Line</h2>
              <p>Engineered for strength. Built for precision. Designed for long-term performance.</p>
              <div className={styles.projectFacts}><b>115 ft × 2.5 ft</b><b>PLC + HMI</b><b>FAT → Installation → Commissioning</b></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className={styles.workflowSection}>
        <div className="container-x">
          <span className={styles.workflowEyebrow}>Our Project Workflow</span>
          <div className={styles.workflowTrack}>
            {workflow.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div key={step.name} className={styles.workflowStep} aria-label={step.name} title={step.name} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .045 }}>
                  <span className={styles.workflowNumber}>{String(i + 1).padStart(2, "0")}</span>
                  <div><Icon aria-hidden="true" /></div>
                  <span className={styles.workflowName}>{step.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact-automation" className={styles.contactSection}>
        <div className="container-x">
          <motion.div className={styles.contactCard} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }}>
            <Image src="/automation-sol/process-automation-cta.png" alt="Industrial automation robot arm visualization" fill className={styles.contactImage} sizes="100vw" />
            <div className={styles.contactFade} />
            <div className={styles.contactCopy}>
              <h2>Have an Industrial<br />Process to <span>Automate?</span></h2>
              <p>Let&apos;s engineer the solution.</p>
              <div className={styles.contactActions}>
                <Link className="btn btn-primary" href="/contact">Discuss Your Project <FiArrowRight /></Link>
                <Link className="btn btn-outline" href="/contact">Request a Consultation <FiArrowRight /></Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
