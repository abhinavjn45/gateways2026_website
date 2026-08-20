"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { CONFIG } from "@/lib/config";

/**
 * The one clock on the page.
 *
 * Two pieces need the time — the ticking numerals and the gate that swaps the
 * countdown for the "we're live" panel — so it is computed once here and read
 * through context rather than running two intervals a second apart.
 *
 * THREE THINGS THAT ARE EASY TO GET WRONG:
 *
 * 1. **Hydration.** `Date.now()` differs between the server render and the
 *    client's first paint, so computing remaining time during render would
 *    guarantee a mismatch. The initial value is a placeholder both sides agree
 *    on, and the real one arrives in an effect.
 * 2. **Drift.** Time is recomputed from the clock every tick, never
 *    decremented. A decrementing counter drifts, and drifts badly when the tab
 *    is backgrounded and timers are throttled to once a minute or paused
 *    outright — hence also the recompute on `visibilitychange`.
 * 3. **Announcement cadence.** The numerals are `aria-hidden` and a
 *    visually-hidden live region carries the same information once a MINUTE. A
 *    live region firing every second never stops talking and makes the page
 *    unusable with a screen reader.
 *
 * The `children` passed in are server-rendered and never re-created by a tick,
 * so React bails out of re-rendering them; only the components that actually
 * call `useClock` run again each second.
 */

const PLACEHOLDER = "—";

export interface Clock {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  /** True once the target has passed. Drives the stage → live swap. */
  past: boolean;
}

const INITIAL: Clock = {
  days: PLACEHOLDER,
  hours: PLACEHOLDER,
  minutes: PLACEHOLDER,
  seconds: PLACEHOLDER,
  past: false,
};

const INITIAL_SPOKEN = "Loading the countdown to the theme reveal.";

const pad = (n: number) => String(n).padStart(2, "0");
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

interface Tick {
  clock: Clock;
  spoken: string;
  minute: number;
}

function compute(target: number): Tick {
  const remaining = target - Date.now();

  if (remaining <= 0) {
    return {
      clock: { ...INITIAL, past: true },
      spoken: CONFIG.liveSpoken,
      minute: -1,
    };
  }

  const total = Math.floor(remaining / 1000);
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);

  return {
    clock: {
      // `days` is not padded to two digits — a three-digit countdown is normal
      // this far out, and forcing width would either clip it or letterbox it.
      days: String(d),
      hours: pad(h),
      minutes: pad(m),
      seconds: pad(total % 60),
      past: false,
    },
    spoken: `${plural(d, "day")}, ${plural(h, "hour")} and ${plural(m, "minute")} until the theme reveal.`,
    minute: m,
  };
}

const ClockContext = createContext<Clock>(INITIAL);
const SpokenContext = createContext<string>(INITIAL_SPOKEN);

export const useClock = () => useContext(ClockContext);
export const useSpoken = () => useContext(SpokenContext);

export function ClockProvider({ children }: { children: React.ReactNode }) {
  const [clock, setClock] = useState<Clock>(INITIAL);
  const [spoken, setSpoken] = useState(INITIAL_SPOKEN);

  useEffect(() => {
    const target = new Date(CONFIG.startsAt).getTime();
    if (Number.isNaN(target)) {
      setSpoken("The countdown date is not set correctly.");
      return;
    }

    let lastMinute = -2;
    let id: ReturnType<typeof setInterval> | undefined;

    /** Returns true once the target has passed — i.e. there is nothing left to count. */
    const tick = () => {
      const next = compute(target);
      setClock(next.clock);
      if (next.minute !== lastMinute) {
        lastMinute = next.minute;
        setSpoken(next.spoken);
      }
      return next.clock.past;
    };

    // If the date is already behind us, render the live state once and never
    // start a timer at all. Anyone arriving after the event should not be
    // paying for an interval that re-derives the same "it's over" every second.
    if (tick()) return;

    const stopIfDone = () => {
      if (tick()) clearInterval(id);
    };

    id = setInterval(stopIfDone, 1000);

    const onVisible = () => {
      if (!document.hidden) stopIfDone();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return (
    <ClockContext.Provider value={clock}>
      <SpokenContext.Provider value={spoken}>{children}</SpokenContext.Provider>
    </ClockContext.Provider>
  );
}
