"use client";

import Image from "next/image";
import { useRef } from "react";
import { FiCalendar, FiMapPin } from "react-icons/fi";
import SectionHeading from "@/components/shared/SectionHeading";
import { formatContentDate, type SuccessfulEvent } from "@/components/shared/content-types";
import { useContent } from "@/hooks/useContent";

const fallbackSuccessfulEvents: SuccessfulEvent[] = [
  {
    id: -1,
    title: "Auditorium Mall Activation",
    short_description: "A high-footfall mall activation designed for family-friendly engagement and live robotics demonstrations.",
    main_image: "/field-project/auditorium-mall.jpg",
    event_date: "2025-10-12",
    venue_name: "Auditorium Mall",
    city: "",
    state: "",
    event_type: "Mall Activation",
    category: "Mall Activation",
    is_featured: 1,
    gallery: [],
  },
  {
    id: -2,
    title: "CP67 Mall Activation",
    short_description: "A modular mall experience suited to medium-sized shopping centres with consistent weekday and weekend traffic.",
    main_image: "/field-project/cp67-mall.jpg",
    event_date: "2025-11-09",
    venue_name: "CP67 Mall",
    city: "",
    state: "",
    event_type: "Mall Activation",
    category: "Mall Activation",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -3,
    title: "Kopa Mall Activation",
    short_description: "A community-focused activation designed to attract local families and student groups with hands-on robotics experiences.",
    main_image: "/field-project/kopa-mall.jpg",
    event_date: "2025-12-07",
    venue_name: "Kopa Mall",
    city: "",
    state: "",
    event_type: "Mall Activation",
    category: "Mall Activation",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -4,
    title: "RCity Mall Activation",
    short_description: "An activation built for large regional malls with broad demographic reach and strong weekend visitor numbers.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2026-01-18",
    venue_name: "R City Mall",
    city: "",
    state: "",
    event_type: "Mall Activation",
    category: "Mall Activation",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -10,
    title: "Nexus Westend Mall",
    short_description: "A hands-on robotics experience bringing interactive technology into the mall.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2024-01-01",
    venue_name: "Nexus Westend Mall",
    city: "Aundh, Pune",
    state: "",
    event_type: "Robotics / Interactive Experience",
    category: "Robotics / Interactive Experience",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -11,
    title: "Aero Mall",
    short_description: "An interactive robotics zone designed for hands-on visitor engagement.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2025-01-01",
    venue_name: "Aero Mall",
    city: "Pune",
    state: "",
    event_type: "Robotics / Interactive Experience",
    category: "Robotics / Interactive Experience",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -12,
    title: "Elpro City Square Mall",
    short_description: "A robotics experience zone bringing hands-on technology into the retail space.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2026-01-01",
    venue_name: "Elpro City Square Mall",
    city: "Pune",
    state: "",
    event_type: "Robotics / Interactive Experience",
    category: "Robotics / Interactive Experience",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -13,
    title: "Capital Mall",
    short_description: "An end-to-end interactive robotics installation built for visitor engagement.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2025-01-01",
    venue_name: "Capital Mall",
    city: "Vasai",
    state: "",
    event_type: "Robotics / Interactive Experience",
    category: "Robotics / Interactive Experience",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -14,
    title: "Pavilion Mall",
    short_description: "A bespoke robotics zone creating an immersive hands-on technology experience.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2025-01-01",
    venue_name: "Pavilion Mall",
    city: "Pune",
    state: "",
    event_type: "Robotics / Interactive Experience",
    category: "Robotics / Interactive Experience",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -15,
    title: "Inorbit Mall",
    short_description: "An interactive robotics experience designed for hands-on visitor engagement.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2025-01-01",
    venue_name: "Inorbit Mall",
    city: "Vadodara",
    state: "",
    event_type: "Robotics / Interactive Experience",
    category: "Robotics / Interactive Experience",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -16,
    title: "Phoenix Marketcity",
    short_description: "A premium robotics installation combining hands-on learning and interactive technology.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2025-01-01",
    venue_name: "Phoenix Marketcity",
    city: "Viman Nagar, Pune",
    state: "",
    event_type: "Robotics / Interactive Experience",
    category: "Robotics / Interactive Experience",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -17,
    title: "Parul University",
    short_description: "A dedicated university robotics zone for hands-on learning and technology exploration.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2026-01-01",
    venue_name: "Parul University",
    city: "Vadodara",
    state: "",
    event_type: "Robotics Zone",
    category: "Robotics Zone",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -18,
    title: "Forum Mall",
    short_description: "An interactive robotics zone designed for engaging hands-on experiences.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2026-01-01",
    venue_name: "Forum Mall",
    city: "Bengaluru",
    state: "",
    event_type: "Robotics / Interactive Experience",
    category: "Robotics / Interactive Experience",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -19,
    title: "Nexus City Centre",
    short_description: "A hands-on robotics experience created for mall visitors.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2026-01-01",
    venue_name: "Nexus City Centre",
    city: "Mysore",
    state: "",
    event_type: "Robotics / Interactive Experience",
    category: "Robotics / Interactive Experience",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -20,
    title: "Tapadia Mall",
    short_description: "A robotics-focused interactive zone built for technology engagement.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2026-01-01",
    venue_name: "Tapadia Mall",
    city: "Amravati",
    state: "",
    event_type: "Robotics / Interactive Experience",
    category: "Robotics / Interactive Experience",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -21,
    title: "Esplanade Mall Delhi",
    short_description: "An interactive robotics zone bringing hands-on technology to mall visitors.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2026-01-01",
    venue_name: "Esplanade Mall",
    city: "Delhi",
    state: "",
    event_type: "Robotics / Interactive Experience",
    category: "Robotics / Interactive Experience",
    is_featured: 0,
    gallery: [],
  },
  {
    id: -22,
    title: "Esplanade Mall Bhubaneswar",
    short_description: "A tailored robotics installation designed for hands-on technology engagement.",
    main_image: "/field-project/Rcity-mall.jpg",
    event_date: "2026-01-01",
    venue_name: "Esplanade Mall",
    city: "Bhubaneswar",
    state: "",
    event_type: "Robotics / Interactive Experience",
    category: "Robotics / Interactive Experience",
    is_featured: 0,
    gallery: [],
  },
];

export default function SuccessfulEventsSection() {
  const state = useContent<SuccessfulEvent>("successful-events");
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const apiTitles = new Set(state.items.map((event) => event.title.trim().toLowerCase()));
  const events = [
    ...state.items,
    ...fallbackSuccessfulEvents.filter((event) => !apiTitles.has(event.title.trim().toLowerCase())),
  ];

  function scroll(direction: number) {
    const element = sliderRef.current;
    if (!element) return;
    element.scrollBy({
      left: direction * Math.max(280, element.clientWidth * 0.82),
      behavior: "smooth",
    });
  }

  return (
    <section id="successful-events" className="compact-section successful-events-section">
      <div className="container-x">
        <SectionHeading index="02" eyebrow="Successful Event Gallery" title="Recently delivered by Botbruz" />

        <div className="successful-events-slider relative mt-9">
          <button
            type="button"
            aria-label="Previous successful event"
            className="successful-events-slider__arrow successful-events-slider__arrow--prev"
            onClick={() => scroll(-1)}
          >
            ‹
          </button>

          <div ref={sliderRef} className="successful-events-slider__track no-scrollbar">
            {events.map((event) => (
              <article key={event.id} className="successful-events-card card">
                <div className="successful-events-card__image">
                  <Image
                    fill
                    className="object-cover"
                    src={event.main_image || event.gallery?.[0]?.src || "/homepage/00.jpg"}
                    alt={event.title}
                    sizes="(min-width: 1280px) 31vw, (min-width: 768px) 46vw, 84vw"
                  />
                </div>
                <div className="successful-events-card__body">
                  <div className="successful-events-card__meta">
                    <span><FiCalendar aria-hidden="true" />{event.event_date?.slice(0, 4) || formatContentDate(event.event_date)}</span>
                    {event.venue_name && (
                      <span><FiMapPin aria-hidden="true" />{[event.venue_name, event.city, event.state].filter(Boolean).join(", ")}</span>
                    )}
                  </div>
                  <h3>{event.title}</h3>
                  <p>{event.short_description}</p>
                  {event.category && <span className="successful-events-card__category">{event.category}</span>}
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next successful event"
            className="successful-events-slider__arrow successful-events-slider__arrow--next"
            onClick={() => scroll(1)}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
