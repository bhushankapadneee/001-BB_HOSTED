"use client";

import Image from "next/image";
import { useState } from "react";

type GalleryItem = {
  id: string;
  src: string;
  alt: string;
};

const galleryItems: GalleryItem[] = Array.from({ length: 21 }, (_, index) => ({
  id: String(index + 1).padStart(2, "0"),
  src: `/roboarena/gallery/gallery-${String(index + 1).padStart(2, "0")}.webp`,
  alt: `RoboArena field experience ${index + 1}`,
}));

const rows = [
  galleryItems.slice(0, 7),
  galleryItems.slice(7, 14),
  galleryItems.slice(14, 21),
];

type GalleryRowProps = {
  items: GalleryItem[];
  rowIndex: number;
  hoveredRow: number | null;
  onHoverRow: (row: number | null) => void;
};

function GallerySequence({
  items,
  rowIndex,
  duplicate = false,
}: {
  items: GalleryItem[];
  rowIndex: number;
  duplicate?: boolean;
}) {
  return (
    <div
      className="robo-photo-wall__row-sequence"
      aria-hidden={duplicate || undefined}
    >
      {items.map((item, itemIndex) => (
        <figure
          className={`robo-photo-wall__tile tile-${itemIndex + 1}`}
          key={`${duplicate ? "copy-" : ""}${rowIndex}-${item.id}`}
          tabIndex={duplicate ? -1 : 0}
        >
          <Image
            src={item.src}
            alt={duplicate ? "" : item.alt}
            fill
            loading="lazy"
            sizes="(max-width: 700px) 58vw, (max-width: 1100px) 36vw, 380px"
            className="robo-photo-wall__image"
          />
        </figure>
      ))}
    </div>
  );
}

function GalleryRow({ items, rowIndex, hoveredRow, onHoverRow }: GalleryRowProps) {
  return (
    <div
      className={`robo-photo-wall__row robo-photo-wall__row--${rowIndex + 1} ${
        hoveredRow === rowIndex ? "is-hovered" : ""
      }`}
      onMouseEnter={() => onHoverRow(rowIndex)}
      onMouseLeave={() => onHoverRow(null)}
      onFocus={() => onHoverRow(rowIndex)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          onHoverRow(null);
        }
      }}
    >
      <div className="robo-photo-wall__row-track">
        <GallerySequence items={items} rowIndex={rowIndex} />
        <GallerySequence items={items} rowIndex={rowIndex} duplicate />
      </div>
    </div>
  );
}

export default function RoboArenaMediaGallery() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  return (
    <section className="robo-photo-wall" aria-labelledby="robo-photo-wall-title">
      <div className="container-x robo-photo-wall__header">
        <span className="eyebrow">RoboArena gallery</span>
        <h2 id="robo-photo-wall-title">Botbruz RoboArena Moments</h2>
        <p>Explore field moments, venue activations and hands-on RoboArena experiences.</p>
      </div>

      <div
        className="robo-photo-wall__viewport"
        aria-label="Continuous RoboArena photo gallery"
      >
        <div className="robo-photo-wall__rows">
          {rows.map((items, rowIndex) => (
            <GalleryRow
              key={rowIndex}
              items={items}
              rowIndex={rowIndex}
              hoveredRow={hoveredRow}
              onHoverRow={setHoveredRow}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
