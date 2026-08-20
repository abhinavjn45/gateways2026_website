"use client";

import { useClock } from "@/components/clock";
import s from "@/app/cosmic.module.css";

/**
 * The ticking numerals, and nothing else.
 *
 * They are `aria-hidden` in full: the same information reaches assistive tech
 * through `<Announcer/>`, which lives outside the panel this sits in so that it
 * survives the swap to the live state. All of the timing is in `clock.tsx`;
 * this file is only presentation.
 *
 * Seconds and the separator before them are dropped under 30rem in CSS rather
 * than by a media-query hook here: a JS breakpoint would have to guess during
 * the server render and then correct itself, which is a visible reflow for the
 * exact users on the smallest screens.
 */
export function Countdown() {
  const clock = useClock();

  return (
    <div className={s.countdown} aria-hidden="true">
      <div className={s.unit}>
        <span className={s.unitValue}>{clock.days}</span>
        <span className={s.unitLabel}>Days</span>
      </div>
      <span className={s.unitSep}>:</span>
      <div className={s.unit}>
        <span className={s.unitValue}>{clock.hours}</span>
        <span className={s.unitLabel}>Hours</span>
      </div>
      <span className={s.unitSep}>:</span>
      <div className={s.unit}>
        <span className={s.unitValue}>{clock.minutes}</span>
        <span className={s.unitLabel}>Minutes</span>
      </div>
      <span className={`${s.unitSep} ${s.sepOptional}`}>:</span>
      <div className={`${s.unit} ${s.unitOptional}`}>
        <span className={`${s.unitValue} ${s.unitValueDim}`}>{clock.seconds}</span>
        <span className={s.unitLabel}>Seconds</span>
      </div>
    </div>
  );
}
