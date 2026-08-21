"use client";

import { useEffect, useState } from "react";
import { FiBriefcase, FiClock, FiMapPin, FiX } from "react-icons/fi";
import CareerApplicationForm from "@/app/careers/_components/CareerApplicationForm";
import ContentState from "@/components/shared/ContentState";
import SectionHeading from "@/components/shared/SectionHeading";
import { type JobOpening } from "@/components/shared/content-types";
import { useContent } from "@/hooks/useContent";

const benefits = [
  {
    title: "Real projects, day one",
    copy: "Ship work that appears in live arenas, classrooms and public installations.",
  },
  {
    title: "Cross-discipline exposure",
    copy: "Work alongside hardware, education and field-operations teams.",
  },
  {
    title: "Fast decisions, flat structure",
    copy: "A small team that reviews every application personally.",
  },
];

export default function CareersContent() {
  const state = useContent<JobOpening>("job-openings");
  const active = state.items.filter((job) => job.opening_status !== "Closed");
  const formRoles = active.map((job) => ({ id: String(job.id), title: job.title }));
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);

  useEffect(() => {
    if (!selectedJob) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedJob(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedJob]);

  return (
    <>
      <section id="roles" className="careers-roles compact-section">
        <div className="container-x">
          <SectionHeading index="01" eyebrow="Open Roles" title="Current openings at Botbruz" />

          {active.length ? (
            <div className="careers-roles__grid mt-12">
              {active.map((job) => (
                <article className="role-card role-card--clickable" key={job.id}>
                  <button
                    type="button"
                    className="role-card__hit-area"
                    onClick={() => setSelectedJob(job)}
                    aria-label={`Apply for ${job.title}`}
                  >
                    <span className="role-card__label">{job.department || "Botbruz"}</span>
                    <h3>{job.title}</h3>
                    <p className="role-card__copy">{job.short_summary}</p>
                    <div className="role-card__meta">
                      <span><FiClock aria-hidden="true" />{job.employment_type}</span>
                      <span><FiMapPin aria-hidden="true" />{job.location}</span>
                      {job.experience_requirement && <span><FiBriefcase aria-hidden="true" />{job.experience_requirement}</span>}
                      {job.opening_status === "Open" ? (
                        <span className="role-card__apply">Apply →</span>
                      ) : (
                        <span className="role-card__status">{job.opening_status}</span>
                      )}
                    </div>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <ContentState
              {...state}
              empty="There are no active openings right now. You can still send a general application below."
            />
          )}
        </div>
      </section>

      <section id="apply" className="careers-apply compact-section">
        <div className="container-x">
          <SectionHeading index="02" eyebrow="Apply" title="Send us your application" />
          <div className="careers-apply__grid mt-10">
            <div className="careers-apply__panel">
              <h3>Why join Botbruz</h3>
              <div className="careers-apply__benefits">
                {benefits.map((item) => (
                  <div key={item.title}>
                    <b>{item.title}</b>
                    <p>{item.copy}</p>
                  </div>
                ))}
              </div>
            </div>
            <CareerApplicationForm roles={formRoles} />
          </div>
        </div>
      </section>

      {selectedJob && (
        <div
          className="career-application-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-application-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedJob(null);
          }}
        >
          <div className="career-application-modal__panel">
            <div className="career-application-modal__header">
              <div>
                <span>Apply for</span>
                <h2 id="career-application-modal-title">{selectedJob.title}</h2>
                <p>{[selectedJob.department, selectedJob.location, selectedJob.employment_type].filter(Boolean).join(" · ")}</p>
              </div>
              <button
                type="button"
                className="career-application-modal__close"
                onClick={() => setSelectedJob(null)}
                aria-label="Close application form"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            <div className="career-application-modal__form">
              <CareerApplicationForm
                key={String(selectedJob.id)}
                roles={formRoles}
                initialRoleId={String(selectedJob.id)}
                modal
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
