"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiClock, FiMapPin } from "react-icons/fi";
import ContentState from "@/components/shared/ContentState";
import SectionHeading from "@/components/shared/SectionHeading";
import { type UpcomingEvent } from "@/components/shared/content-types";
import { useContent } from "@/hooks/useContent";

function eventDateParts(value: string) {
  const date = new Date(`${value}T00:00:00`);
  return {
    day: new Intl.DateTimeFormat("en-IN", { day: "2-digit" }).format(date),
    month: new Intl.DateTimeFormat("en-IN", { month: "short" }).format(date),
    year: new Intl.DateTimeFormat("en-IN", { year: "numeric" }).format(date),
    weekday: new Intl.DateTimeFormat("en-IN", { weekday: "long" }).format(date),
  };
}

export default function UpcomingEventsSection() {
  const state = useContent<UpcomingEvent>("upcoming-events");
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  function scroll(direction: number) {
    const track = sliderRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".upcoming-event-card");
    const distance = card ? card.offsetWidth + 18 : track.clientWidth * 0.86;
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  }

  return (
    <section id="upcoming-events" className="compact-section upcoming-events-section">
      <div className="container-x">
        <div className="upcoming-events-section__heading-row">
          <SectionHeading index="01" eyebrow="Upcoming Events" title="What’s next for Botbruz" />
          {state.items.length > 1 && (
            <div className="upcoming-events-section__controls" aria-label="Upcoming event slider controls">
              <button type="button" aria-label="Previous event" onClick={() => scroll(-1)}>
                <FiArrowLeft aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next event" onClick={() => scroll(1)}>
                <FiArrowRight aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {state.items.length ? (
          <div ref={sliderRef} className="upcoming-events-slider no-scrollbar">
            {state.items.map((event) => {
              const date = eventDateParts(event.start_date);
              const location = [event.venue_name, event.city, event.state].filter(Boolean).join(", ");

              return (
                <article className="upcoming-event-card" key={event.id}>
                  <div className="upcoming-event-card__image">
                    <Image
                      fill
                      src={event.cover_image || "/homepage/00.jpg"}
                      alt={event.title}
                      sizes="(max-width: 640px) 32vw, (max-width: 1024px) 220px, 240px"
                      className="object-cover"
                    />
                  </div>

                  <div className="upcoming-event-card__content">
                    <span className="upcoming-event-card__eyebrow">
                      {date.weekday}{event.start_time ? `, ${event.start_time.slice(0, 5)}` : ""}
                    </span>
                    <h3>{event.title}</h3>
                    <p>{event.short_description}</p>

                    <div className="upcoming-event-card__meta">
                      {location && (
                        <span><FiMapPin aria-hidden="true" />{location}</span>
                      )}
                      {event.duration_label && (
                        <span><FiClock aria-hidden="true" />{event.duration_label}</span>
                      )}
                    </div>

                    <div className="upcoming-event-card__actions">
                      {event.registration_url && (
                        <a href={event.registration_url} target="_blank" rel="noopener noreferrer">
                          {event.ticket_label || "Register"}
                        </a>
                      )}
                      {event.full_description && (
                        <button
                          type="button"
                          aria-expanded={expandedId === event.id}
                          onClick={() => setExpandedId(expandedId === event.id ? null : event.id)}
                        >
                          {expandedId === event.id ? "Hide details" : "Details"}
                        </button>
                      )}
                    </div>

                    {expandedId === event.id && event.full_description && (
                      <p className="upcoming-event-card__details">{event.full_description}</p>
                    )}
                  </div>

                  <div className="upcoming-event-card__date" aria-label={`${date.month} ${date.day}, ${date.year}`}>
                    <span>{date.month}</span>
                    <strong>{date.day}</strong>
                    <small>{date.year}</small>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <ContentState {...state} empty="No upcoming events are published right now. Check back soon." />
        )}
      </div>
    </section>
  );
}
