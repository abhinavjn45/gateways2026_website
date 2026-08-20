"use client";

import { useEffect, useState } from "react";
import s from "@/app/cosmic.module.css";

/**
 * 140 twinkling points behind everything else.
 *
 * Generated on the CLIENT, after mount, and never on the server. Two reasons,
 * and the first is the hard one:
 *
 *  - `Math.random()` produces different numbers on the server than in the
 *    browser, so a server-rendered starfield is a guaranteed hydration
 *    mismatch — React would throw away the markup and re-render anyway.
 *  - Under `prefers-reduced-motion` there should be no starfield at all, and
 *    the server has no way to know. Deciding after mount means those users
 *    download the markup for zero stars rather than for 140 stopped ones.
 *
 * Purely decorative: if this never renders the page is still complete. It is
 * built in code rather than hand-written into the markup only because 140
 * positioned spans would bury the actual content.
 */

const COUNT = 140;

interface Star {
  left: string;
  top: string;
  size: string;
  opacity: number;
  delay: string;
  duration: string;
}

function makeStars(): Star[] {
  return Array.from({ length: COUNT }, () => {
    // Bias toward small: a uniform distribution reads as evenly-spaced dots
    // rather than as a sky.
    const size = Math.pow(Math.random(), 2.4) * 2.4 + 0.6;
    return {
      left: `${(Math.random() * 100).toFixed(3)}%`,
      top: `${(Math.random() * 100).toFixed(3)}%`,
      size: `${size.toFixed(2)}px`,
      opacity: Number((0.25 + Math.random() * 0.65).toFixed(2)),
      delay: `${(Math.random() * 6).toFixed(2)}s`,
      duration: `${(3.5 + Math.random() * 5).toFixed(2)}s`,
    };
  });
}

export function Starfield() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStars(makeStars());
  }, []);

  return (
    <div className={s.stars} aria-hidden="true">
      {stars.map((star, i) => (
        <span
          key={i}
          className={s.star}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}
