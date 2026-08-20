"use client";

import { useSpoken } from "@/components/clock";
import s from "@/app/cosmic.module.css";

/**
 * The visually-hidden live region: the only part of the countdown assistive
 * tech actually hears. See `clock.tsx` for why it updates once a minute rather
 * than once a second.
 *
 * It is rendered OUTSIDE `<Gate>`, deliberately. The static version put the
 * summary inside the countdown panel, so at the moment the target passed the
 * panel was hidden and the region carrying "the theme is revealed" went with
 * it — the one announcement that mattered was the one that never fired. Kept
 * mounted across the swap, it survives to speak.
 */
export function Announcer() {
  return (
    <p className={s.srOnly} role="status" aria-live="polite">
      {useSpoken()}
    </p>
  );
}
