"use client";

import { useEffect, useRef, useState } from "react";

export function HomeCarousel({
  images,
  fit = "cover",
  imageClass,
  columns = 3,
  loop = false,
}: {
  images: { src: string; alt: string }[];
  fit?: "cover" | "contain";
  imageClass?: string;
  columns?: number;
  loop?: boolean;
}) {
  if (loop) return <LoopCarousel images={images} imageClass={imageClass} />;
  return <PagedCarousel images={images} fit={fit} imageClass={imageClass} columns={columns} />;
}

function PagedCarousel({
  images,
  fit,
  imageClass,
  columns,
}: {
  images: { src: string; alt: string }[];
  fit: "cover" | "contain";
  imageClass?: string;
  columns: number;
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

function LoopCarousel({
  images,
  imageClass,
}: {
  images: { src: string; alt: string }[];
  imageClass?: string;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const pause = useRef(false);
  const setWidth = useRef(0);
  const copies = images.length > 1 ? 3 : 1;
  const track = Array.from({ length: copies }, () => images).flat();

  useEffect(() => {
    const el = scroller.current;
    if (!el || images.length < 2) return;

    function measure() {
      const card = el?.querySelector<HTMLElement>("[data-card]");
      if (!el || !card) return;
      const styles = getComputedStyle(el);
      const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
      setWidth.current = (card.offsetWidth + gap) * images.length;
      if (el.scrollLeft < setWidth.current * 0.5) el.scrollLeft = setWidth.current;
    }

    measure();
    const jumping = { current: false };
    const onScroll = () => {
      if (jumping.current) return;
      const width = setWidth.current;
      if (!width) return;
      if (el.scrollLeft < width * 0.5) {
        jumping.current = true;
        el.scrollLeft += width;
        jumping.current = false;
      } else if (el.scrollLeft >= width * 1.5) {
        jumping.current = true;
        el.scrollLeft -= width;
        jumping.current = false;
      }
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, [images.length]);

  useEffect(() => {
    const el = scroller.current;
    if (!el || images.length < 2) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const delta = now - last;
      last = now;
      if (!pause.current && document.visibilityState === "visible") el.scrollLeft += delta * 0.07;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [images.length]);

  function nudge(direction: number) {
    const el = scroller.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (!el || !card) return;
    const styles = getComputedStyle(el);
    const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
    el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: "smooth" });
  }

  const drag = useRef({ active: false, startX: 0, scroll: 0 });
  const hovering = useRef(false);

  return (
    <div>
      <div className="mb-6 flex justify-center gap-2">
        <button type="button" aria-label="Назад" onClick={() => nudge(-1)} className="flex size-9 items-center justify-center rounded-full bg-black text-white">
          ←
        </button>
        <button type="button" aria-label="Вперёд" onClick={() => nudge(1)} className="flex size-9 items-center justify-center rounded-full bg-black text-white">
          →
        </button>
      </div>
      <div
        ref={scroller}
        className="flex cursor-grab touch-pan-x gap-5 overflow-x-auto px-5 [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        onMouseEnter={() => {
          hovering.current = true;
          pause.current = true;
        }}
        onMouseLeave={() => {
          hovering.current = false;
          if (!drag.current.active) pause.current = false;
        }}
        onPointerDown={(event) => {
          if (event.pointerType === "touch" || !scroller.current) return;
          drag.current = { active: true, startX: event.clientX, scroll: scroller.current.scrollLeft };
          pause.current = true;
          scroller.current.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current.active || !scroller.current) return;
          scroller.current.scrollLeft = drag.current.scroll - (event.clientX - drag.current.startX);
        }}
        onPointerUp={() => {
          drag.current.active = false;
          pause.current = hovering.current;
        }}
        onPointerCancel={() => {
          drag.current.active = false;
          pause.current = hovering.current;
        }}
      >
        {track.map((image, index) => (
          <img
            key={`${image.src}-${index}`}
            data-card
            src={image.src}
            alt={image.alt}
            draggable={false}
            className={imageClass ?? "h-[420px] w-[78vw] shrink-0 rounded-[10px] object-cover md:h-[460px] md:w-[380px]"}
          />
        ))}
      </div>
    </div>
  );
}
