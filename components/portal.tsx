import s from "@/app/cosmic.module.css";

/**
 * The portal: three nested rings on different rotations, a soft core, and one
 * mote in orbit. Pure CSS — no canvas, no library, nothing to hydrate — which
 * is why it can stay a SERVER component and ship as plain markup.
 *
 * `open` is the state after the countdown reaches zero: the two counter-turning
 * inner rings and the orbiting mote drop away, leaving only the outer ring and
 * a lit core. Fewer moving parts reads as arrival rather than as anticipation.
 */
export function Portal({ open = false }: { open?: boolean }) {
  return (
    <div className={s.portal} aria-hidden="true">
      <div className={s.portalGlow} />
      <div className={`${s.portalRing} ${s.portalRingOuter}`} />
      {!open && (
        <>
          <div className={`${s.portalRing} ${s.portalRingMid}`} />
          <div className={`${s.portalRing} ${s.portalRingInner}`} />
        </>
      )}
      <div className={s.portalCore} />
      {!open && (
        <div className={s.portalOrbit}>
          <span className={s.portalMote} />
        </div>
      )}
    </div>
  );
}
