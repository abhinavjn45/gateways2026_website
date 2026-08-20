"use client";

import { useClock } from "@/components/clock";

/**
 * Swaps the countdown hero for the "the gate is open" panel the moment the
 * target passes.
 *
 * Both panels are passed in as props so both are SERVER-rendered: this
 * component decides which one is on screen and renders nothing itself. That is
 * what keeps every word of the page in the initial HTML — the client boundary
 * is drawn around the *decision*, not around the content.
 *
 * The countdown wins on the server render, which is the right default: it is
 * what a visitor sees for the whole life of this page bar one instant, and if
 * JavaScript never arrives, a live countdown frozen at its placeholder is a far
 * less confusing page than a premature "the gate is open".
 */
export function Gate({ stage, live }: { stage: React.ReactNode; live: React.ReactNode }) {
  const { past } = useClock();
  return <>{past ? live : stage}</>;
}
