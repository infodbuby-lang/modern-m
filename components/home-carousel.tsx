"use client";

import { useState } from "react";

export function HomeCarousel({
  images,
  fit = "cover",
  imageClass,
  columns = 3,
}: {
  images: { src: string; alt: string }[];
  fit?: "cover" | "contain";
  imageClass?: string;
  columns?: number;
}) {
  const [index, setIndex] = useState(0);
  const visible = columns;
  const max = Math.max(0, images.length - 1);

  function shift(step: number) {
    setIndex((current) => (current + step + images.length) % images.length);
  }

  const frame = Array.from({ length: Math.min(visible, images.length) }, (_, offset) => images[(index + offset) % images.length]);

  return (
    <div>
      <div className="mb-6 flex justify-center gap-2">
        <button type="button" aria-label="Назад" onClick={() => shift(-1)} className="flex size-9 items-center justify-center rounded-full bg-black text-white">
          ←
        </button>
        <button type="button" aria-label="Вперёд" onClick={() => shift(1)} className="flex size-9 items-center justify-center rounded-full bg-black text-white">
          →
        </button>
      </div>
      <div className="flex justify-center gap-5 overflow-x-auto">
        {frame.map((image) => (
          <img
            key={`${image.src}-${index}`}
            src={image.src}
            alt={image.alt}
            className={imageClass ?? (fit === "contain" ? "h-80 w-full rounded-2xl bg-[#f7f6f8] object-contain p-3" : "h-[420px] w-full rounded-2xl object-cover")}
          />
        ))}
      </div>
      <p className="sr-only">Слайд {index + 1} из {max + 1}</p>
    </div>
  );
}
