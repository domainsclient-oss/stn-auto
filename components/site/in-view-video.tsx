"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  webm: string;
  mp4: string;
  poster: string;
  label: string;
  className?: string;
};

/**
 * Muted background loop for a gallery slot. The file only starts loading when
 * the slot comes near the viewport, plays while visible and pauses when
 * scrolled away. Visitors who prefer reduced motion see the still poster.
 */
export function InViewVideo({ webm, mp4, poster, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [visible, setVisible] = useState(false);

  // Watch the slot; skip entirely for reduced-motion visitors
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setLoad(true);
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Once sources are attached, load them a single time
  useEffect(() => {
    if (load) ref.current?.load();
  }, [load]);

  // Play while visible, pause when scrolled away
  useEffect(() => {
    const el = ref.current;
    if (!el || !load) return;
    if (visible) el.play().catch(() => {});
    else el.pause();
  }, [visible, load]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      aria-label={label}
    >
      {load ? (
        <>
          <source src={webm} type="video/webm" />
          <source src={mp4} type="video/mp4" />
        </>
      ) : null}
    </video>
  );
}
