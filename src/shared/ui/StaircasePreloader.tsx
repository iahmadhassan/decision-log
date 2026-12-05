import { useEffect, useState } from "react";

interface StaircasePreloaderProps {
  quote: string;
  attribution: string;
  onComplete: () => void;
}

const PANELS = Array.from({ length: 8 }, (_, index) => index);
const HOLD_DURATION = 4_000;
const EXIT_DURATION = 850;
const STAGGER_DURATION = 55;

export function StaircasePreloader({
  quote,
  attribution,
  onComplete,
}: StaircasePreloaderProps) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
    };
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const holdDuration = reducedMotion ? 500 : HOLD_DURATION;
    const exitDuration = reducedMotion ? 0 : EXIT_DURATION;
    const staggerDuration = reducedMotion ? 0 : STAGGER_DURATION;
    const exitTimer = window.setTimeout(
      () => setIsExiting(true),
      holdDuration,
    );
    const completionTimer = window.setTimeout(
      onComplete,
      holdDuration + exitDuration + staggerDuration * (PANELS.length - 1) + 80,
    );

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(completionTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`staircase-preloader${isExiting ? " is-exiting" : ""}`}
      data-phase={isExiting ? "exiting" : "holding"}
      role="status"
      aria-label="Opening the page"
    >
      <figure className="preloader-quote">
        <blockquote>{quote}</blockquote>
        <figcaption>{attribution}</figcaption>
      </figure>
      {PANELS.map((index) => (
        <span
          className="staircase-panel"
          key={index}
          aria-hidden="true"
          style={{
            left: `${(index * 100) / PANELS.length}%`,
            width: `calc(${100 / PANELS.length}% + 1.5px)`,
            animationDelay: `${STAGGER_DURATION * index}ms`,
            animationDuration: `${EXIT_DURATION}ms`,
          }}
        />
      ))}
    </div>
  );
}
