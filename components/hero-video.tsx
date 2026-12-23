"use client";

import { useEffect, useRef, useState } from "react";

const POSTER = "/media/video/osveshenie-hero-poster.webp";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;

    const tryPlay = () => {
      video.muted = true;
      void video.play().catch(() => undefined);
    };

    tryPlay();
    window.addEventListener("touchstart", tryPlay, { once: true, passive: true });
    window.addEventListener("click", tryPlay, { once: true });
    return () => {
      window.removeEventListener("touchstart", tryPlay);
      window.removeEventListener("click", tryPlay);
    };
  }, [reduceMotion]);

  if (reduceMotion) {
    return <img src={POSTER} alt="" className="hero-poster" />;
  }

  return (
    <video
      ref={videoRef}
      className="hero-video"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={POSTER}
      disablePictureInPicture
      controlsList="nodownload"
    >
      <source src="/media/video/osveshenie-hero-720.mp4" type="video/mp4" media="(max-width: 768px)" />
      <source src="/media/video/osveshenie-hero.webm" type="video/webm" />
      <source src="/media/video/osveshenie-hero.mp4" type="video/mp4" />
    </video>
  );
}
