"use client";

import { useEffect, useRef } from "react";
import s from "@/app/cosmic.module.css";

/**
 * A star, in place of the pointer.
 *
 * THREE RULES THIS FOLLOWS, because a custom cursor is one of the easiest
 * things on a page to get wrong:
 *
 * 1. **The native cursor is only hidden once this is actually running.** The
 *    `cursor: none` rule keys off `html[data-star-cursor]`, and that attribute
 *    is set here, in an effect. With JavaScript off, or before hydration, the
 *    real pointer is untouched — a page that hides your cursor and then fails
 *    to draw a replacement is unusable.
 * 2. **Fine pointers only.** On touch there is no cursor to replace, and the
 *    star would sit wherever the last tap landed. `(pointer: fine)` gates it,
 *    and the query is re-checked live so plugging in a mouse turns it on.
 * 3. **No lag, ever.** The star is written straight to a transform on the
 *    pointer's own coordinates. A trailing or eased cursor looks charming in a
 *    demo and feels broken the moment you try to hit something with it. The
 *    only movement of its own is the twinkle, which is CSS.
 *
 * Writes go through one rAF: `mousemove` can fire several times per frame, and
 * every one of them would otherwise cost a style recalc for a position that is
 * about to be overwritten anyway.
 */
export function StarCursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fine = window.matchMedia("(pointer: fine)");
    const root = document.documentElement;

    let raf = 0;
    let x = -100;
    let y = -100;
    let over = false;

    const paint = () => {
      raf = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      // Anything the browser would have shown a hand for gets a brighter, larger
      // star, so the affordance the native cursor carried is not simply lost.
      const hot = !!(e.target as Element | null)?.closest?.("a, button");
      if (hot !== over) {
        over = hot;
        el.classList.toggle(s.starHot, hot);
      }
      if (!raf) raf = requestAnimationFrame(paint);
    };

    // Leaving the window should take the star with it, or it strands itself at
    // the edge of the page over whatever is underneath.
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget) el.classList.add(s.starGone);
    };
    const onOver = () => el.classList.remove(s.starGone);

    const enable = () => {
      root.dataset.starCursor = "on";
      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseout", onOut);
      document.addEventListener("mouseover", onOver);
    };

    const disable = () => {
      delete root.dataset.starCursor;
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mouseover", onOver);
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const sync = () => (fine.matches ? enable() : disable());

    sync();
    fine.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      disable();
    };
  }, []);

  // Starts off-screen and hidden: until the pointer moves we do not know where
  // it is, and a star parked at 0,0 on load is worse than no star.
  return <div ref={ref} className={`${s.starCursor} ${s.starGone}`} aria-hidden="true" />;
}
